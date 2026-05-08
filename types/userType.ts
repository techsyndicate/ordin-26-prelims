import { EntryTicketType, TicketType } from "./ticketType";

export interface userType {
  _id: string;
  username: string;
  email: string;
  password: string;
  balance: number;
  tickets: Array<TicketType>;
  entryTicket: Array<EntryTicketType>;
}
