import { Component, Input } from '@angular/core';
import { NgxChartsModule } from '@swimlane/ngx-charts';

@Component({
  selector: 'app-pie-chart',
  standalone: true,
  imports: [NgxChartsModule],
  templateUrl: './pie-chart.html',
  styleUrls: ['./pie-chart.scss']
})
export class PieChart {
  @Input() chartType: 'pie' | 'advanced-pie' | 'bar' | 'bar-horizontal' | 'number-card' | 'tree-map' = 'pie';
  @Input() generations: { name: string, value: number }[] = [];
  @Input() colorScheme: string = 'cool';
  @Input() chartTitle: string = '';
}
