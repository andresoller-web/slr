import type { ReactNode } from "react";

// Texto da política enviado pela Plataforma SLR (Laura) em 25/11/2026 (versão final).
// Para atualizar: edite as seções abaixo e a data em "Última atualização".

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-xl md:text-2xl font-bold text-[#1E1E1E]">{title}</h2>
      {children}
    </section>
  );
}

function P({ children }: { children: ReactNode }) {
  return <p className="text-base leading-relaxed text-neutral-700">{children}</p>;
}

export default function Privacidade() {
  return (
    <div className="w-full px-4 py-16 md:py-24">
      <article className="max-w-3xl mx-auto flex flex-col gap-10">
        <header className="flex flex-col gap-3">
          <h1 className="text-3xl md:text-4xl font-bold text-[#1E1E1E]">
            Política de Privacidade
          </h1>
          <p className="text-sm text-neutral-500">
            Última atualização: 25 de novembro de 2026
          </p>
          <P>
            A SLR Engenharia (SLR Construções e Incorporações Ltda.), com sede
            na Rua Narciso Sturlini, 302, cj. 1106, Torre do Paço, Centro,
            Osasco/SP, CEP 06018-095, respeita a sua privacidade e trata dados
            pessoais conforme a Lei Geral de Proteção de Dados (Lei
            13.709/2018, LGPD). Esta política explica quais dados coletamos
            neste site e nos nossos contatos comerciais, para que usamos e como
            você pode exercer seus direitos.
          </P>
        </header>

        <Section title="1. Dados que coletamos">
          <P>
            <strong>Quando você preenche um formulário:</strong>
          </P>
          <ul className="list-disc pl-6 flex flex-col gap-1 text-base leading-relaxed text-neutral-700">
            <li>contato e orçamento: nome, empresa, e-mail, telefone e cidade;</li>
            <li>
              pop-up: nome, empresa, e-mail, telefone, tipo de obra, mensagem e
              as autorizações de contato que você marcar;
            </li>
            <li>
              trabalhe conosco: nome, e-mail, telefone, mensagem e currículo
              (arquivo);
            </li>
            <li>
              cadastro de fornecedor: nome, e-mail, telefone, mensagem e
              portfólio.
            </li>
          </ul>
          <P>
            <strong>Quando você navega no site:</strong> página visitada,
            página de origem, parâmetros de campanha (UTM), tipo de código de
            clique de anúncio, idioma e tipo de aparelho. A cidade, o estado e
            o país são estimados pelo endereço IP no momento da visita;{" "}
            <strong>o IP não é guardado</strong>.
          </P>
          <P>
            <strong>Identificador anônimo do visitante:</strong> o site grava
            no seu navegador um código aleatório (no armazenamento local do
            navegador, <strong>sem cookie</strong>) para reconhecer visitas do
            mesmo aparelho. Esse código não identifica você. Ele só passa a ser
            ligado a uma pessoa quando você mesmo se identifica, ao enviar um
            formulário com consentimento ou ao clicar em um link de um e-mail
            nosso.
          </P>
          <P>
            <strong>Contatos comerciais:</strong> para prospecção de empresas
            (B2B), podemos tratar dados profissionais de pessoas que ocupam
            cargos de decisão, como nome, cargo, e-mail e telefone
            corporativos, obtidos de fontes públicas ou de bases comerciais
            licenciadas.
          </P>
        </Section>

        <Section title="2. Ferramentas de terceiros e cookies">
          <P>
            O site usa{" "}
            <strong>
              Google Analytics 4, Google Ads e Pixel da Meta
              (Facebook/Instagram)
            </strong>
            . Essas ferramentas usam cookies próprios para medir audiência e o
            resultado de anúncios. O tratamento feito por elas segue as
            políticas do Google e da Meta. Você pode bloquear ou apagar cookies
            nas configurações do seu navegador. Isso não impede o uso do site.
          </P>
          <P>
            O identificador anônimo da SLR, descrito no item 1, não usa cookie.
          </P>
        </Section>

        <Section title="3. Para que usamos os dados">
          <ul className="list-disc pl-6 flex flex-col gap-1 text-base leading-relaxed text-neutral-700">
            <li>
              responder ao seu contato e enviar propostas: os dados de um
              formulário são usados para responder ao seu pedido;
            </li>
            <li>
              apresentar nossos serviços de obras para empresas (e-mail,
              telefone e WhatsApp): para quem preencheu um formulário, só se
              você marcou a autorização de contato; para contatos comerciais
              B2B, por legítimo interesse, sempre com opção de saída;
            </li>
            <li>
              avaliar candidaturas enviadas pelo &quot;Trabalhe conosco&quot; e
              conduzir processos seletivos;
            </li>
            <li>cadastrar fornecedores e convidá-los para cotações;</li>
            <li>
              entender quais páginas e campanhas trazem interessados, para
              melhorar o site e os anúncios;
            </li>
            <li>cumprir obrigações legais e contratuais.</li>
          </ul>
          <P>
            <strong>Bases legais (art. 7º da LGPD):</strong> consentimento
            (formulários), execução de contrato ou procedimentos preliminares
            (propostas e obras), legítimo interesse (prospecção B2B e métricas
            do site, sempre com opção de saída) e cumprimento de obrigação
            legal.
          </P>
        </Section>

        <Section title="4. Comunicações">
          <P>
            Todo e-mail comercial traz um link para você deixar de receber
            nossas mensagens. Por telefone ou WhatsApp, basta pedir para não
            ser mais contatado. Registramos o pedido e ele é respeitado em
            todos os canais.
          </P>
        </Section>

        <Section title="5. Compartilhamento">
          <P>
            Não vendemos dados pessoais. Compartilhamos apenas com prestadores
            que nos ajudam a operar (hospedagem, banco de dados, envio de
            e-mail, telefonia e mensagens, verificação de e-mail e ferramentas
            de análise), sob contrato e só para essas finalidades, e com
            autoridades quando a lei exigir. Alguns desses prestadores
            armazenam dados fora do Brasil, com as garantias previstas na LGPD.
          </P>
        </Section>

        <Section title="6. Por quanto tempo guardamos">
          <P>
            Pelo tempo necessário para as finalidades acima ou enquanto durar a
            relação comercial. Depois disso, pelo prazo exigido por lei.{" "}
            <strong>Currículos</strong> ficam guardados por até 12 meses a
            partir do envio e depois são apagados (antes disso, se o candidato
            pedir). <strong>Cadastros de fornecedores</strong> ficam guardados
            enquanto o cadastro estiver ativo. Dados de quem pediu para não ser
            contatado ficam guardados apenas o mínimo necessário para garantir
            que o pedido continue sendo respeitado.
          </P>
        </Section>

        <Section title="7. Seus direitos">
          <P>
            Você pode pedir a confirmação de que tratamos seus dados, acesso,
            correção, anonimização, bloqueio ou eliminação, portabilidade,
            informação sobre compartilhamento e revogação do consentimento
            (art. 18 da LGPD). Para isso, escreva para{" "}
            <a
              href="mailto:comercial@slrengenharia.com?subject=Privacidade"
              className="font-bold underline"
            >
              comercial@slrengenharia.com
            </a>{" "}
            com o assunto &quot;Privacidade&quot;. Respondemos em até 15 dias.
            Você também pode reclamar à Autoridade Nacional de Proteção de
            Dados (ANPD).
          </P>
        </Section>

        <Section title="8. Segurança">
          <P>
            Usamos conexão criptografada, controle de acesso por perfil com
            verificação em duas etapas e registro de acessos para proteger os
            dados.
          </P>
        </Section>

        <Section title="9. Alterações">
          <P>
            Esta política pode ser atualizada. A data no topo indica a versão
            em vigor.
          </P>
        </Section>
      </article>
    </div>
  );
}
