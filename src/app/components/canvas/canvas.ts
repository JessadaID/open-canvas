import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-canvas',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './canvas.html',
  styleUrl: './canvas.css',
})
export class Canvas implements AfterViewInit {
  @ViewChild('drawingCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  
  private ctx!: CanvasRenderingContext2D;
  private isDrawing = false;

  // Drawing properties
  public strokeColor = '#000000';
  public lineWidth = 5;
  public isEraser = false;

  ngAfterViewInit() {
    this.initCanvas();
  }

  private initCanvas() {
    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d')!;
    
    // Set canvas size to match its display size or a fixed size
    canvas.width = window.innerWidth * 0.8;
    canvas.height = window.innerHeight * 0.7;
    
    // Initialize line styles
    this.ctx.lineCap = 'round';
    this.ctx.lineJoin = 'round';
  }

  public startDrawing(event: MouseEvent) {
    this.isDrawing = true;
    const { offsetX, offsetY } = event;
    
    this.ctx.beginPath();
    this.ctx.moveTo(offsetX, offsetY);
    
    // Configure context for current stroke
    this.updateContext();
  }

  public draw(event: MouseEvent) {
    if (!this.isDrawing) return;
    
    const { offsetX, offsetY } = event;
    this.ctx.lineTo(offsetX, offsetY);
    this.ctx.stroke();
  }

  public stopDrawing() {
    this.isDrawing = false;
    this.ctx.closePath();
  }

  private updateContext() {
    if (this.isEraser) {
      // Use destination-out to erase (make transparent)
      this.ctx.globalCompositeOperation = 'destination-out';
    } else {
      this.ctx.globalCompositeOperation = 'source-over';
      this.ctx.strokeStyle = this.strokeColor;
    }
    this.ctx.lineWidth = this.lineWidth;
  }

  public toggleEraser() {
    this.isEraser = !this.isEraser;
  }

  public clearCanvas() {
    const canvas = this.canvasRef.nativeElement;
    this.ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}
