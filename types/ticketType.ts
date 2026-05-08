export interface TicketType {
  _id: string;
  name: string;
  tagline: string;
  ticket_id: string;
  codename: string;
}

export interface EntryTicketType {
  name: string;
  tagline: string;
  ticket_id: string;
  codename: string;
  uid: string;
}
