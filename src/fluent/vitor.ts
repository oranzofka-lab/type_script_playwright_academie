import { EntryHall } from "./entry_hall.ts";

new EntryHall("jan Novak")
  .entryBathroom()
  .returnToEntryHall()
  .entryBathroom()
  .returnToEntryHall();
