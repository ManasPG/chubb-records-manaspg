import { Component, computed, inject } from '@angular/core';
import { TicketService } from '../ticket.service';

@Component({
  standalone: true,
  templateUrl: './summary.html',
  styleUrl: './summary.css'
})
export class Summary {
  private readonly tickets = inject(TicketService);
  readonly total = computed(() => this.tickets.tickets().length);
  readonly open = computed(() => this.tickets.tickets().filter(ticket => ticket.status === 'Open').length);
  readonly resolved = computed(() => this.tickets.tickets().filter(ticket => ticket.status === 'Resolved').length);
}
