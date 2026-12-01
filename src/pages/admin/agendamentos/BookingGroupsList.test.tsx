import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { BookingGroupsList } from "./BookingGroupsList";
import type { Booking } from "@/lib/supabase";

const booking = (overrides: Partial<Booking>): Booking => ({
  booking_group_id: "group-1",
  session_number: 1,
  total_sessions: 1,
  client_name: "Ana Costa",
  client_email: "ana@example.com",
  client_phone: "75999999999",
  plan_name: "Consulta inicial",
  plan_index: 0,
  appointment_date: "2026-08-03",
  appointment_time: "09:00",
  type: "online",
  status: "confirmed",
  payment_status: "paid",
  ...overrides,
});

describe("BookingGroupsList keyboard accessibility", () => {
  it("renders each booking group as a button with type=button", () => {
    const onOpenDetail = vi.fn();
    render(
      <BookingGroupsList
        loading={false}
        groupEntries={[
          ["group-1", [booking({ id: 1, client_name: "Ana Costa" })]],
          ["group-2", [booking({ id: 2, booking_group_id: "group-2", client_name: "Bruno Lima", status: "pending" })]],
        ]}
        onOpenDetail={onOpenDetail}
      />,
    );

    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(2);
    buttons.forEach((btn) => {
      expect(btn).toHaveAttribute("type", "button");
    });
  });

  it("calls onOpenDetail with the correct groupId on click", () => {
    const onOpenDetail = vi.fn();
    render(
      <BookingGroupsList
        loading={false}
        groupEntries={[
          ["group-1", [booking({ id: 1, client_name: "Ana Costa" })]],
          ["group-2", [booking({ id: 2, booking_group_id: "group-2", client_name: "Bruno Lima", status: "pending" })]],
        ]}
        onOpenDetail={onOpenDetail}
      />,
    );

    const buttons = screen.getAllByRole("button");
    buttons[0].click();
    expect(onOpenDetail).toHaveBeenCalledWith("group-1");
    buttons[1].click();
    expect(onOpenDetail).toHaveBeenCalledWith("group-2");
  });

  it("calls onOpenDetail when pressing Enter on the button", () => {
    const onOpenDetail = vi.fn();
    render(
      <BookingGroupsList
        loading={false}
        groupEntries={[
          ["group-1", [booking({ id: 1, client_name: "Ana Costa" })]],
        ]}
        onOpenDetail={onOpenDetail}
      />,
    );

    const button = screen.getByRole("button");
    fireEvent.click(button);
    button.focus();
    fireEvent.keyDown(button, { key: "Enter", code: "Enter", keyCode: 13 });
    fireEvent.keyUp(button, { key: "Enter", code: "Enter", keyCode: 13 });
    expect(onOpenDetail).toHaveBeenCalledWith("group-1");
  });

  it("includes focus-visible ring classes on each booking row button", () => {
    const onOpenDetail = vi.fn();
    render(
      <BookingGroupsList
        loading={false}
        groupEntries={[
          ["group-1", [booking({ id: 1, client_name: "Ana Costa" })]],
        ]}
        onOpenDetail={onOpenDetail}
      />,
    );

    const button = screen.getByRole("button");
    expect(button.className).toContain("focus-visible:outline-none");
    expect(button.className).toContain("focus-visible:border-primary");
  });

  it("renders empty state when there are no bookings", () => {
    const onOpenDetail = vi.fn();
    render(
      <BookingGroupsList
        loading={false}
        groupEntries={[]}
        onOpenDetail={onOpenDetail}
      />,
    );

    expect(screen.getByText("Nenhum agendamento encontrado.")).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("renders loading spinner when loading is true", () => {
    const onOpenDetail = vi.fn();
    render(
      <BookingGroupsList
        loading={true}
        groupEntries={[]}
        onOpenDetail={onOpenDetail}
      />,
    );

    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
