// liste-contacts.ts
import { Component, Input, Output, EventEmitter, OnInit, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Contact } from '../app/contact.interface';
import { FormsModule } from '@angular/forms';


@Component({
selector: 'app-liste-contacts',
standalone: true,
imports: [CommonModule,FormsModule], 
templateUrl: './liste-contacts.html',
})



export class ListeContacts implements OnInit, OnDestroy, OnChanges {
    // Reçoit le tableau de contacts depuis le parent
    @Input() contacts: Contact[] = [];
    @Output() contactSupprime = new EventEmitter<number>();
    
    supprimer(index: number): void {
        if (confirm('Confirmer la suppression ?')) {
            this.contactSupprime.emit(index);
        }
    }



  dateChargement: string = '';
  nombreAjouts: number = 0;
  recherche: string = '';


  get contactsFiltres(): Contact[] {
  if (!this.recherche.trim()) return this.contacts;
  const terme = this.recherche.toLowerCase();
  return this.contacts.filter(c =>
    c.nom.toLowerCase().includes(terme) ||
    c.email.toLowerCase().includes(terme)
  );
}

  constructor() {
    console.log('[1] constructor() appelé');
  }


  ngOnInit(): void {
     console.log('[2] ngOnInit() appelé');
     console.log(`Contacts reçus : ${this.contacts.length}`);
     this.dateChargement = new Date().toLocaleTimeString('fr-FR');
   }
   ngOnChanges(changes: SimpleChanges): void {
    if (changes['contacts']) {
      const avant   = changes['contacts'].previousValue;
      const apres   = changes['contacts'].currentValue;
      const premier = changes['contacts'].firstChange;

      console.log('ngOnChanges() appelé');
      console.log('  Premier appel ?', premier);
      console.log('  Avant :', avant?.length ?? 0, 'contact(s)');
      console.log('  Après :', apres?.length ?? 0, 'contact(s)');

      if (!premier) this.nombreAjouts++;
    }
  }


   ngOnDestroy(): void {
     console.log('[3] ngOnDestroy() appelé — nettoyage');
   }

}