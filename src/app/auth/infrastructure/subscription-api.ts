import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export type PlanType = 'FREE' | 'PREMIUM' | 'ENTERPRISE';

/**
 * Client of the Subscription Service (through the API Gateway).
 * Registers the plan the user chose during sign-up.
 */
@Injectable({ providedIn: 'root' })
export class SubscriptionApi {
  private http = inject(HttpClient);
  private readonly subscriptionsUrl =
    `${environment.platformProviderApiBaseUrl}${environment.platformProviderSubscriptionsEndpointPath}`;

  /** POST /api/v1/subscriptions: subscribes the user to the chosen plan. */
  subscribeUser(userId: number, planType: PlanType): Observable<unknown> {
    return this.http.post(this.subscriptionsUrl, { userId, planType });
  }

  /**
   * Subscribes the user without blocking the sign-up flow: if the Subscription Service fails,
   * the account is still created and the error is only logged.
   */
  subscribeUserInBackground(userId: number, planType: PlanType): void {
    this.subscribeUser(userId, planType).subscribe({
      next: () => console.log(`[SubscriptionApi] User ${userId} subscribed to ${planType}`),
      error: err => console.error(`[SubscriptionApi] Could not subscribe user ${userId} to ${planType}`, err)
    });
  }
}
