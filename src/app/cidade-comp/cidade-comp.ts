import { Component } from '@angular/core';
import { CidadeInterface } from '../cidade-interface';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-cidade-comp',
  standalone: false,
  templateUrl: './cidade-comp.html',
  styleUrl: './cidade-comp.css',
})
export class CidadeComp {
  city: CidadeInterface[] = [];
  formGroupCity: FormGroup;


  constructor (private formBuilder: FormBuilder){

    this.formGroupCity = formBuilder.group({
      id: ['', Validators.required],
      name: ['', Validators.required],
      uf: ['', Validators.required],
      population: ['', Validators.required],
      fundacao: ['', Validators.required],
      prefeito: ['', Validators.required],
      img: ['', Validators.required]

    });

  }
    save() {
      if (this.formGroupCity.valid) {
        this.city.push(this.formGroupCity.value);
        this.formGroupCity.reset();
      } else {
        alert('Formulário inválido. Por favor, preencha todos os campos obrigatórios.');

      }
    }

}
