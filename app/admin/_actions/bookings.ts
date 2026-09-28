"use server";

import { z } from "zod";
import { adminReturnPath } from "@/lib/admin";
import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { complete, databaseFail, fail, firstError, uuid, value } from "./shared";

export async function setBookingStatusAction(formData: FormData) {
  const actor = await requireAdmin();
  const returnTo = adminReturnPath(formData, "/admin/bookings");
  const parsed = z
    .object({ id: uuid, status: z.enum(["confirmed", "cancelled"]) })
    .safeParse({ id: value(formData, "id"), status: value(formData, "status") });
  if (!parsed.success) fail(returnTo, firstError(parsed.error));

  const admin = createAdminClient();
  const { data: booking, error } = await admin
    .from("bookings")
    .update({ status: parsed.data.status })
    .eq("id", parsed.data.id)
    .select("id")
    .single();
  // 23505: restoring a booking whose slot has since been taken by someone else.
  if (error?.code === "23505") {
    fail(returnTo, "That slot has been booked by someone else since, so this booking cannot be restored.");
  }
  if (error || !booking) databaseFail(returnTo, "Updating the booking", error?.message);

  const cancelled = parsed.data.status === "cancelled";
  await complete(
    actor.id,
    returnTo,
    cancelled ? "Booking cancelled. The slot is open again." : "Booking restored.",
    {
      action: cancelled ? "booking.cancelled" : "booking.restored",
      entity: "booking",
      entityId: parsed.data.id,
    },
    ["/admin/bookings", "/booking"],
  );
}

export async function deleteBookingAction(formData: FormData) {
  const actor = await requireAdmin();
  const returnTo = adminReturnPath(formData, "/admin/bookings");
  const id = value(formData, "id");
  const idResult = uuid.safeParse(id);
  if (!idResult.success) fail(returnTo, firstError(idResult.error));

  const admin = createAdminClient();
  const { data: deleted, error } = await admin
    .from("bookings")
    .delete()
    .eq("id", id)
    .select("id")
    .single();
  if (error || !deleted) databaseFail(returnTo, "Deleting the booking", error?.message);

  await complete(
    actor.id,
    returnTo,
    "Booking deleted.",
    { action: "booking.deleted", entity: "booking", entityId: id },
    ["/admin/bookings", "/booking"],
  );
}
