import { Component } from '@angular/core';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PieChart } from '../../components/pie-chart/pie-chart';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-nextpage',
  imports: [PieChart, FormsModule, CommonModule],
  templateUrl: './nextpage.html',
  styleUrls: ['./nextpage.scss'],
  animations: [
    trigger('listStagger', [
      transition('* => *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(10px)' }),
          stagger(100, [
            animate('400ms ease-in', style({ opacity: 1, transform: 'none' }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class Nextpage {

  chartType: 'pie' | 'advanced-pie' | 'bar' | 'bar-horizontal' | 'number-card' | 'tree-map' = 'pie';
  generations: { name: string, value: number }[] = [];
  colorScheme = 'cool';

  // 用於暫存 input 欄位
  newName: string = '';
  newValue: number | null = null;
  apiResult: any = null;

  title() {
    return 'this is the next page';
  }

  addGeneration() {
    if (this.newName && this.newValue !== null && this.newValue !== undefined) {
      this.generations.push({ name: this.newName, value: this.newValue });
      this.newName = '';
      this.newValue = null;
    }
  }

  async callGenerations() {
    // dev: http://localhost:3000/api/cwa，prod: /api/cwa
    const params = new URLSearchParams({
      limit: '1',
      offset: '1',
      format: 'JSON',
      sort: 'Date',
      timeFrom: '2025-08-01',
      timeTo: '2025-08-07',
      DataType: 'stationObsTimes'
    }).toString();
    let url = '';
    if (window.location.hostname === 'localhost') {
      url = `http://localhost:3000/api/cwa?${params}`;
    } else {
      // 部屬到vercel後 使用cwa呼叫serverless api call
      url = `/api/cwa?${params}`;
    }
    try {
      const res = await fetch(url);
      this.apiResult = await res.json();
      // 解析 API 回傳，取出日期與雨量
      const locations = this.apiResult?.records?.location || [];
      if (locations.length > 0) {
        const obsTimes = locations[0]?.stationObsTimes?.stationObsTime || [];
        this.generations = obsTimes.map((item: any) => ({
          name: item.Date,
          value: item.weatherElements?.Precipitation === 'T' ? 0 : parseFloat(item.weatherElements?.Precipitation || '0')
        }));
      } else {
        this.generations = [];
      }
      alert('API 呼叫成功！\n' + JSON.stringify(this.generations, null, 2));
    } catch (e) {
      alert('API 呼叫失敗：' + e);
    }
    this.chartType = 'pie'; // 送出後自動顯示圓餅圖
  }

  submitGenerations() {
    // 這裡可加上送出後的處理邏輯，例如 API 呼叫或顯示訊息
    alert('送出成功！目前資料：' + JSON.stringify(this.generations));
    this.chartType = 'pie'; // 送出後自動顯示圓餅圖
  }
}
