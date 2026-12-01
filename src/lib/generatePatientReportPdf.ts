import type { jsPDF } from "jspdf";
import type { PatientReport } from "@/lib/supabase";
import { ageYears, formatBirthDate, formatIsoDate } from "@/lib/patientReportUtils";

const RGB = {
  green: [6, 95, 70] as const,
  greenSoft: [110, 231, 183] as const,
  text: [17, 24, 39] as const,
  muted: [107, 114, 128] as const,
  border: [229, 231, 235] as const,
  bg: [255, 255, 255] as const,
  note: [248, 250, 252] as const,
};

function formatDate(date: Date) {
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function wrapParagraph(doc: jsPDF, paragraph: string, maxWidth: number): string[] {
  const normalized = paragraph.replace(/\s+/g, " ").trim();
  if (!normalized) return [""];

  const measure = (value: string) => doc.getTextWidth(value);
  const lines: string[] = [];
  let current = "";

  const flushCurrent = () => {
    if (current) lines.push(current);
    current = "";
  };

  const pushLongWord = (word: string) => {
    let chunk = "";
    for (const char of word) {
      const candidate = chunk + char;
      if (measure(candidate) <= maxWidth) {
        chunk = candidate;
      } else {
        if (chunk) lines.push(chunk);
        chunk = char;
      }
    }
    if (chunk) lines.push(chunk);
  };

  for (const word of normalized.split(" ")) {
    if (measure(word) > maxWidth) {
      flushCurrent();
      pushLongWord(word);
      continue;
    }

    const candidate = current ? `${current} ${word}` : word;
    if (measure(candidate) <= maxWidth) {
      current = candidate;
    } else {
      flushCurrent();
      current = word;
    }
  }

  flushCurrent();
  return lines;
}

async function loadImageDataUrl(src: string): Promise<string> {
  const response = await fetch(src);
  if (!response.ok) {
    throw new Error(`Falha ao carregar imagem: ${src}`);
  }

  const blob = await response.blob();
  return await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error(`Falha ao ler imagem: ${src}`));
    reader.readAsDataURL(blob);
  });
}

/** Subconjunto do paciente usado no PDF (aceita o Patient do admin e o WorkspacePatient). */
export interface ReportPdfPatient {
  name?: string | null;
  city?: string | null;
  birth_date?: string | null;
}

/** Subconjunto do relatório usado no PDF. */
export type ReportPdfContent = Pick<PatientReport, "title" | "report_date" | "report_text">;

/**
 * Dados opcionais do profissional. Sem este parâmetro, o PDF mantém os valores fixos do
 * admin (Dr. Fillipe David / CRN-5 / assinatura.png). Quando informado (ex.: workspace),
 * nada do Dr. Fillipe é reaproveitado: a assinatura só aparece com `signatureUrl`.
 */
export interface PatientReportPdfProfessional {
  name?: string | null;
  crn?: string | null;
  signatureUrl?: string | null;
}

export async function generatePatientReportPdf(
  patient: ReportPdfPatient,
  report: ReportPdfContent,
  professional?: PatientReportPdfProfessional,
): Promise<jsPDF> {
  const custom = professional != null;
  const professionalName = custom
    ? professional?.name?.trim() || "Nutricionista"
    : "Dr. Fillipe David";
  const professionalRole = custom
    ? ["Nutricionista", professional?.crn?.trim()].filter(Boolean).join(" · ")
    : "Nutricionista · CRN-5";
  const signatureSrc = custom ? professional?.signatureUrl ?? null : "/assinatura.png";
  const { jsPDF: jsPDFCtor } = await import("jspdf");
  const doc = new jsPDFCtor({ unit: "mm", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  const bodyWidth = contentWidth - 18;

  const age = ageYears(patient.birth_date);
  const info = [
    patient.city ? patient.city : null,
    patient.birth_date ? `Nascimento: ${formatBirthDate(patient.birth_date)}` : null,
    age != null ? `${age} anos` : null,
  ].filter(Boolean) as string[];

  const text = report.report_text.trim();
  const lineHeight = 5;
  const headerHeight = 34;
  const footerHeight = 24;
  let y = margin + headerHeight + 8;
  const maxY = pageHeight - margin - footerHeight;

  const ensureSpace = (needed: number) => {
    if (y + needed <= maxY) return;
    doc.addPage();
    y = margin + 10;
  };

  doc.setFillColor(...RGB.green);
  doc.rect(0, 0, pageWidth, headerHeight, "F");

  doc.setTextColor(...RGB.greenSoft);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text("RELATORIO CLINICO PERSONALIZADO", margin, 9);

  doc.setTextColor(...RGB.bg);
  doc.setFontSize(18);
  doc.text(patient.name || "Paciente", margin, 19);

  doc.setTextColor(...RGB.greenSoft);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text(`Gerado em ${formatDate(new Date())}`, margin, 27);

  const meta = [
    report.title || null,
    report.report_date ? `Data: ${formatIsoDate(report.report_date)}` : null,
  ].filter(Boolean) as string[];
  if (info.length > 0 || meta.length > 0) {
    doc.text([...meta, ...info].join("  ·  "), pageWidth - margin, 27, { align: "right" });
  }

  y += 4;

  if (text) {
    text.split(/\n+/).forEach((paragraph) => {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      const paragraphLines = wrapParagraph(doc, paragraph, bodyWidth);
      const paragraphHeight = Math.max(1, paragraphLines.length) * lineHeight + 2;
      ensureSpace(paragraphHeight);
      doc.setTextColor(...RGB.text);
      doc.text(paragraphLines, margin + 2, y);
      y += paragraphHeight;
    });
  } else {
    ensureSpace(12);
    doc.setFillColor(...RGB.note);
    doc.setDrawColor(...RGB.border);
    doc.roundedRect(margin, y, contentWidth, 14, 3, 3, "FD");
    doc.setTextColor(...RGB.muted);
    doc.setFont("helvetica", "italic");
    doc.setFontSize(9);
    doc.text("O relatorio ainda esta em branco.", margin + 4, y + 9);
    y += 18;
  }

  const signatureBottom = pageHeight - margin - 10;
  const signatureLineY = signatureBottom - 5;
  const signatureImageWidth = 42;
  const signatureImageHeight = 16;
  const signatureImageX = (pageWidth - signatureImageWidth) / 2;
  const signatureImageY = signatureLineY - signatureImageHeight - 1;

  if (signatureSrc) {
    try {
      const signatureImage = await loadImageDataUrl(signatureSrc);
      doc.addImage(signatureImage, "PNG", signatureImageX, signatureImageY, signatureImageWidth, signatureImageHeight);
    } catch (error) {
      console.warn("[generatePatientReportPdf] Assinatura não carregou:", error);
    }
  }

  doc.setDrawColor(...RGB.text);
  doc.setLineWidth(0.2);
  doc.line(pageWidth / 2 - 28, signatureLineY, pageWidth / 2 + 28, signatureLineY);
  doc.setTextColor(...RGB.text);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text(professionalName, pageWidth / 2, signatureLineY + 5, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...RGB.muted);
  doc.text(professionalRole, pageWidth / 2, signatureLineY + 10, { align: "center" });

  const totalPages = doc.getNumberOfPages();
  for (let page = 1; page <= totalPages; page++) {
    doc.setPage(page);
    doc.setTextColor(...RGB.muted);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.text("Documento clinico confidencial", margin, pageHeight - 4);
    doc.text(`Pagina ${page} de ${totalPages}`, pageWidth - margin, pageHeight - 4, { align: "right" });
  }

  return doc;
}
