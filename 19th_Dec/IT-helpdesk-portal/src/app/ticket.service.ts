import { Injectable, signal } from '@angular/core';

export type TicketPriority = 'Low' | 'Medium' | 'High';
export type TicketStatus = 'Open' | 'Resolved';

export interface Ticket {
  id: number;
  title: string;
  issue: string;
  department: string;
  priority: TicketPriority;
  status: TicketStatus;
  raisedBy: string;
}

@Injectable({ providedIn: 'root' })
export class TicketService {
  readonly tickets = signal<Ticket[]>([
    { id: 101, title: 'Laptop not working', issue: 'Laptop not working', department: 'IT', priority: 'High', status: 'Resolved', raisedBy: 'demo-user' },
    { id: 102, title: 'VPN connection failed', issue: 'VPN connection failed', department: 'Finance', priority: 'High', status: 'Open', raisedBy: 'demo-user' },
    { id: 103, title: 'Password reset', issue: 'Password reset', department: 'HR', priority: 'Low', status: 'Resolved', raisedBy: 'demo-user' },
    { id: 104, title: 'Printer not responding', issue: 'Printer not responding', department: 'HR', priority: 'Medium', status: 'Open', raisedBy: 'demo-user' },
    { id: 105, title: 'Software installation', issue: 'Software installation', department: 'IT', priority: 'Low', status: 'Resolved', raisedBy: 'demo-user' },
    { id: 106, title: 'Email access issue', issue: 'Email access issue', department: 'Finance', priority: 'Medium', status: 'Open', raisedBy: 'demo-user' }
  ]);

  getTicket(id: number): Ticket | undefined {
    return this.tickets().find(ticket => ticket.id === id);
  }

  raiseTicket(issue: string, department: string, priority: TicketPriority, raisedBy: string): Ticket {
    const nextId = Math.max(...this.tickets().map(ticket => ticket.id), 100) + 1;
    const ticket: Ticket = { id: nextId, title: issue, issue, department, priority, status: 'Open', raisedBy };
    this.tickets.update(tickets => [ticket, ...tickets]);
    return ticket;
  }

  resolveTicket(id: number): void {
    this.tickets.update(tickets =>
      tickets.map(ticket => ticket.id === id ? { ...ticket, status: 'Resolved' } : ticket)
    );
  }
}
