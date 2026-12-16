import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ApplicationTrackerComponent } from '../application-tracker/application-tracker.component';

@Component({
  selector: 'odop-seller-applications',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ApplicationTrackerComponent],
  template: `<odop-application-tracker />`,
})
export class SellerApplicationsComponent {}
