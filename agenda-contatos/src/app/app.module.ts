import { NgModule } from '@angular/core'; //fornece os recursos principais do Angular, como o NgModule e decorators 
import { BrowserModule } from '@angular/platform-browser'; //permite que a aplicação rode no navegador.
import { FormsModule } from '@angular/forms'; // habilita o uso de formulários e da diretiva [(ngModel)].

import { AppRoutingModule } from './app-routing.module'; //módulo de rotas, responsável pela navegação entre páginas/componentes.
import { AppComponent } from './app.component'; // componente raiz da aplicação.
import { ContatosComponent } from './contatos/contatos.component'; //componente criado para gerenciar e exibir contatos.

@NgModule({
  declarations: [
    AppComponent,  // Componente principal (raiz) da aplicação
    ContatosComponent // Componente Contatos, criado no projeto
  ],
  // modules externos
  imports: [
    BrowserModule,      // Necessário para a aplicação rodar no navegador
    FormsModule,        // Necessário para usar [(ngModel)] nos templates
    AppRoutingModule    // Responsável pelo sistema de rotas (navegação)
  ],
  providers: [],// serviços
  bootstrap: [AppComponent] // qual componente sera carregado qdo rodar
})
// deixa a classe acessivel
export class AppModule { }
