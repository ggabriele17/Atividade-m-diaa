import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-calcula-media',
  imports: [ReactiveFormsModule],
  templateUrl: './calcula-media.html',
  styleUrl: './calcula-media.scss',
})
export class CalculaMedia {
  protected mediaParcial: number | undefined;
  protected mediaFinal: number | undefined;
  protected situacaoFinal: 'Aprovado' | 'Reprovado' | undefined;

  #fb = inject(FormBuilder);
  protected formMedia: FormGroup;
  protected formFinal: FormGroup;

  constructor() {
    this.formMedia = this.#fb.group({
      bim1: [undefined, [Validators.required, Validators.min(0), Validators.max(100)]],
      bim2: [undefined, [Validators.required, Validators.min(0), Validators.max(100)]],
      bim3: [undefined, [Validators.required, Validators.min(0), Validators.max(100)]],
      bim4: [undefined, [Validators.required, Validators.min(0), Validators.max(100)]],
    });

    this.formFinal = this.#fb.group({
      notaAvFinal: [undefined, [Validators.required, Validators.min(0), Validators.max(100)]],
    });
  }

  calcularMediaParcial() {
    if (this.formMedia.invalid) return;

    const { bim1, bim2, bim3, bim4 } = this.formMedia.value;
    this.mediaParcial = (bim1 * 2 + bim2 * 2 + bim3 * 3 + bim4 * 3) / 10;
    this.mediaFinal = undefined;
    this.situacaoFinal = undefined;
  }

  calcularMediaFinal() {
    if (this.mediaParcial === undefined || this.formFinal.invalid) return;

    const notaAvFinal = Number(this.formFinal.value.notaAvFinal);
    const calculo = (this.mediaParcial + notaAvFinal) / 2;
    this.mediaFinal = Number(calculo.toFixed(1));
    this.situacaoFinal = this.mediaFinal >= 60 ? 'Aprovado' : 'Reprovado';
  }
}