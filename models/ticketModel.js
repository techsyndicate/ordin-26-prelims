import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Chai with Shady"],
  },
  ticket_id: {
    type: String,
    required: [true, "#4242-4242-4242"],
  },
  tagline: {
    type: String,
    required: [true, "guess who's back,"],
  },
  codename: {
    type: String,
    required: [true],
    default: "hello",
  },
  uid: {
    type: String,
    required: [true, "user id of the ticket owner"],
  },
});

const Ticket =
  mongoose.models.tickets || mongoose.model("tickets", ticketSchema);

export default Ticket;
