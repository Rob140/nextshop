"use server";

import { updateTag } from "next/cache";

export async function revalidateCatalogAction() {
  updateTag("catalog");
}
