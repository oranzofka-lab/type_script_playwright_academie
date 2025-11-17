import { Bathroom } from "./bathroom.ts";

export class EntryHall {
  readonly visitorName: string;

  constructor(visitorName: string) {
    this.visitorName = visitorName;
    console.log(`Návštěvník ${visitorName} vstoupil do vstupní haly.`);
  }

  entryBathroom() {
    console.log(`Návštěvník ${this.visitorName} jde na zachod.`);
    return new Bathroom(this.visitorName);
  }
}
