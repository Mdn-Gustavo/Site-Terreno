# Documentação de Projeto Acadêmico: Website Institucional para o Beach Tennis Club

## 1. Introdução e Justificativa

O presente documento serve como a documentação técnica e conceitual do projeto de desenvolvimento de um website institucional para o **Beach Tennis Club**. O projeto foi concebido no contexto de um trabalho acadêmico, visando aplicar e demonstrar competências em desenvolvimento *front-end* com tecnologias web padrão.

O objetivo primário deste projeto é simular a criação de uma presença digital robusta para um clube esportivo moderno, com foco na modalidade de Beach Tennis. A necessidade de um website surge da demanda por comunicação eficiente, apresentação de serviços e facilitação de interação com o público-alvo (alunos, professores e visitantes).

## 2. Metodologia de Desenvolvimento

A metodologia adotada para o desenvolvimento deste projeto seguiu o paradigma de **Desenvolvimento Web Estático**, priorizando a velocidade de carregamento, a segurança e a simplicidade de manutenção.

### 2.1. Tecnologias Empregadas

O projeto foi integralmente construído utilizando as linguagens fundamentais da web, garantindo a máxima compatibilidade e acessibilidade:

| Tecnologia | Função Principal |
| :--- | :--- |
| **HTML5** | Estruturação Semântica do Conteúdo e Hierarquia da Informação. |
| **CSS3** | Estilização, Design Responsivo e Implementação da Identidade Visual. |
| **JavaScript (ES6+)** | Implementação de Interatividade, Validação de Formulários e Melhorias na Experiência do Usuário (UX). |

### 2.2. Arquitetura de Informação

A arquitetura de informação foi desenhada para guiar o usuário através dos principais serviços do clube. A estrutura é composta por módulos bem definidos, conforme detalhado na Tabela 1.

**Tabela 1: Módulos e Páginas do Website**

| Módulo | Arquivo Principal | Descrição Funcional |
| :--- | :--- | :--- |
| **Institucional** | `home.html`, `sobre.html` | Apresentação do clube, missão, visão e informações de contato. |
| **Serviços** | `horarios.html`, `areas.html` | Detalhamento da infraestrutura (quadras, áreas de lazer) e agendamento (simulado). |
| **Conteúdo Dinâmico** | `eventos.html`, `esportes.html` | Promoção de atividades, torneios e modalidades esportivas. |
| **Gestão de Usuários** | `aluno.html`, `professor.html`, `cadastro.html` | *Placeholders* para futuras áreas restritas (login/dashboard) e formulário de inscrição. |

## 3. Fluxo de Navegação e Uso (Sitemap)

A usabilidade do website foi priorizada através de um fluxo de navegação intuitivo, acessível a partir do menu principal (`bt-main-nav` em `home.html`). O fluxo de acesso do usuário pode ser resumido da seguinte forma:

### 3.1. Fluxo de Acesso à Informação Geral

O usuário inicia na **Página Inicial (`home.html`)** e pode acessar diretamente as principais informações do clube através da barra de navegação:

*   **Conhecer o Clube:** `Início` -> `Sobre nós` (`sobre.html`) e `Contato` (`contato.html`).
*   **Infraestrutura:** `Áreas` (`areas.html`) para visualizar as instalações (quadras, vestiário, bar).
*   **Serviços:** `Horários` (`horarios.html`) para verificar a disponibilidade de aulas e quadras.
*   **Atividades:** `Eventos` (`eventos.html`) e `Esportes` (`esportes.html`) para saber o que está acontecendo e quais modalidades são oferecidas.

### 3.2. Fluxo de Cadastro e Acesso Restrito

O fluxo para novos membros ou funcionários é iniciado a partir da seção de ações do cabeçalho (`bt-header-top`):

1.  **Novo Membro:** Clicar em `Cadastrar-se` -> Acessar `cadastro.html` (Formulário de Inscrição).
2.  **Acesso Aluno:** Clicar em `Login` -> Acessar `aluno.html` (Área do Aluno).
3.  **Acesso Professor:** Clicar em `Login` -> Acessar `professor.html` (Área do Professor).

A distinção entre as áreas de `aluno.html` e `professor.html` demonstra a intenção de segregar o acesso com base no perfil do usuário, um requisito fundamental para um sistema de gerenciamento de clube.

## 4. Estrutura e Organização do Código

O código-fonte está organizado de forma modular para facilitar a manutenção e a localização de ativos. O diretório principal do projeto foi padronizado para `Pasta-Raiz-do-Site` (sem espaços) para evitar inconsistências em ambientes de hospedagem.

```
Pasta-Raiz-do-Site/
├── Css/              # Folhas de Estilo (CSS)
├── Img/              # Ativos Multimídia (Imagens e Ícones)
├── Js/               # Scripts de Interatividade (JavaScript)
├── Vids/             # Vídeos
├── home.html         # Página de Entrada
├── aluno.html        # Área do Aluno
├── areas.html        # Detalhes das Áreas do Clube
├── cadastro.html     # Formulário de Cadastro
├── contato.html      # Informações de Contato
├── esportes.html     # Modalidades Esportivas
├── eventos.html      # Agenda de Eventos
├── horarios.html     # Horários e Disponibilidade
├── professor.html    # Área do Professor/Funcionário
└── sobre.html        # Sobre o Clube
```

## 5. Resultados e Considerações Finais

O projeto demonstrou a capacidade de desenvolver uma interface de usuário completa e funcional, aderente aos princípios de design responsivo e usabilidade. A separação clara entre estrutura (HTML), apresentação (CSS) e comportamento (JavaScript) reflete a aplicação de boas práticas de engenharia de software.

O projeto atende aos requisitos propostos para o trabalho acadêmico, servindo como um modelo escalável para a futura implementação de funcionalidades *back-end* (como um sistema de agendamento e autenticação de usuários).

## 6. Instruções de Acesso e Visualização

Para visualizar o projeto, siga os passos abaixo:

1.  **Pré-requisito:** Um navegador web moderno (Google Chrome, Mozilla Firefox, etc.).
2.  **Acesso:** Navegue até o diretório `Pasta-Raiz-do-Site/`.
3.  **Execução:** Abra o arquivo `home.html` diretamente no navegador.

---

## 7. Autores e Créditos

O presente projeto foi desenvolvido pelos seguintes acadêmicos:

*   **Pedro Henrique Tomazi**
*   **Tales Costa Mácola**
*   **Antônio Afonso Alves Pereira**
*   **Matheus Henrique Ferreira Grossi**

## 8. Link do video de apresentação
*   https://youtu.be/nMqe7RzqNPY