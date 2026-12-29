import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../auth';
import { TicketService } from '../ticket.service';
import type { Ticket } from '../ticket.service';

@Component({
  standalone: true,
  imports: [RouterLink],
  templateUrl: './ticket-details.html',
  styleUrl: './ticket-details.css'
})
export class TicketDetails {
  readonly auth = inject(AuthService);
  readonly route = inject(ActivatedRoute);
  readonly tickets = inject(TicketService);
  readonly ticket = this.route.snapshot.data['ticket'] as Ticket | null;
  readonly ticketId = this.ticket?.id ?? Number(this.route.snapshot.paramMap.get('id'));

  resolve(): void {
    if (this.auth.currentUser()?.role === 'admin') {
      this.tickets.resolveTicket(this.ticketId);
      if (this.ticket) this.ticket.status = 'Resolved';
    }
  }
}
