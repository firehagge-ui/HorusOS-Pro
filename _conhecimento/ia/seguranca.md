# Segurança do que a Horus entrega

> **Fonte:** grupos IA Business 1 a 5 (comunidade MazyOS) · **primeira gravação:** 02/12/2026.
> **Confiança: MÉDIA.** Skill de segurança ajuda a achar problema, não garante nada. Site e sistema com dado de cliente
> final (CPF, RG, endereço) é assunto de LGPD: na dúvida, o Compliance do `/conselho`.

## Skills de auditoria citadas

### security-audit (repositório skills-sujeito-programador)
- **O que é:** skill de auditoria de segurança para rodar no projeto pelo Claude Code.
- **Serve à Horus para:** revisar CRM, painel do cliente e sistema antes de entregar.
- **Link:** https://github.com/devfraga/skills-sujeito-programador/tree/main/security-audit
- **Selo:** recomendado por mais de um membro · **visto em:** IA Business 1, 24/11/2026.

### security-audit-skill (Cloudflare)
- **O que é:** skill de auditoria publicada pela Cloudflare.
- **Link:** https://github.com/cloudflare/security-audit-skill
- **Selo:** citado uma vez · **visto em:** IA Business 1, 29/11/2026.

### semgrep (skill oficial do Semgrep)
- **O que é:** skill que roda o Semgrep (análise estática) no projeto e pede ao agente para explicar e corrigir os
  achados sem mudar o comportamento, depois roda o scan de novo para validar. Exige Python 3.
- **Serve à Horus para:** passada de segurança antes de entregar sistema ou CRM, junto da security-audit.
- **Link:** https://github.com/semgrep/skills
- **Selo:** citado uma vez · **visto em:** IA Business 2, 02/12/2026. Também citado: skills de pentest para ataque
  simulado, sem nome.

### Skills da Trail of Bits
- **O que é:** conjunto de skills de segurança da Trail of Bits, citado como o que um membro já usa.
- **Selo:** citado uma vez, sem link · **visto em:** IA Business 1, 25/11/2026.

## Cuidados que a rede repete

- **Supabase com o front falando direto com o banco** é onde mais dá problema. Ligar as políticas de acesso por linha
  e aplicar as boas práticas; criar o banco na região de São Paulo (o projeto já no ar não muda de região fácil).
  Plano grátis enche rápido com muito lead.
- **Skill não substitui saber o que está fazendo.** Quem não entende o código não deve confiar a segurança só a uma
  skill (aviso de membro, 29/11).
- **Revisar custa cota.** Membros relatam gastar mais cota revisando do que gerando, e ver 20% de retrabalho como sinal
  de fluxo ruim (ver `fluxos-com-agentes.md`).

## Segurança como serviço

- Um membro vendeu um **Programa de Segurança Operacional**: auditoria, classificação de riscos, correção das
  vulnerabilidades e relatório. Ideia de serviço recorrente para cliente com sistema próprio.
- **Selo:** citado uma vez · **visto em:** IA Business 1, 25/11/2026.
