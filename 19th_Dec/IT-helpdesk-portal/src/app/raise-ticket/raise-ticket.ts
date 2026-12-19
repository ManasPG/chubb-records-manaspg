import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth';
import { TicketPriority, TicketService } from '../ticket.service';

@Component({
  standalone: true,
  imports: [FormsModule],
  templateUrl: './raise-ticket.html',
  styleUrl: './raise-ticket.css'
})
export class RaiseTicket {
  readonly auth = inject(AuthService);
  private readonly tickets = inject(TicketService);
  private readonly router = inject(Router);
  issue = '';
  department = '';
  priority: TicketPriority = 'Medium';

  submit(): void {
    if (!this.issue.trim() || !this.department.trim()) return;
    const user = this.auth.currentUser();
    if (!user) return;
    this.tickets.raiseTicket(this.issue.trim(), this.department.trim(), this.priority, user.username);
    this.router.navigate(['/dashboard/tickets']);
  }
}
