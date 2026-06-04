"use client";

import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import {
  Card,
  CardContent,
  CardContentDescription,
  CardContentHeader,
  CardFooter,
  CardHeader,
} from "@/components/Card";
import { Container } from "@/components/Container";
import { Header } from "@/components/Header";
import { Stats } from "@/components/Stats";
import { StoreLogo } from "@/components/StoreLogo";
import {
  CardExampleGrid,
  ComponentDescription,
  ComponentExample,
  ComponentHeader,
  ComponentSection,
  ComponentTitle,
  ContainerExample,
  ExampleGroup,
  ExampleLabel,
  PageDescription,
  PageHeader,
  PageTitle,
  PreviewContainer,
} from "./styles";

export default function Preview() {
  return (
    <PreviewContainer>
      <PageHeader>
        <PageTitle>Vitrine de componentes</PageTitle>
        <PageDescription>
          Referência visual dos componentes reutilizáveis do efood.
        </PageDescription>
      </PageHeader>

      <ComponentSection>
        <ComponentHeader>
          <ComponentTitle>Logo da loja</ComponentTitle>
          <ComponentDescription>
            Identidade visual utilizada para representar o efood.
          </ComponentDescription>
        </ComponentHeader>
        <ComponentExample>
          <ExampleLabel>Padrão</ExampleLabel>
          <StoreLogo />
        </ComponentExample>
      </ComponentSection>

      <ComponentSection>
        <ComponentHeader>
          <ComponentTitle>Header</ComponentTitle>
          <ComponentDescription>
            Cabeçalho principal com a logo da loja e acesso para entrar.
          </ComponentDescription>
        </ComponentHeader>

        <ComponentExample>
          <ExampleLabel>Padrão</ExampleLabel>
          <Header />
        </ComponentExample>
      </ComponentSection>

      <ComponentSection>
        <ComponentHeader>
          <ComponentTitle>Container</ComponentTitle>
          <ComponentDescription>
            Componente estrutural com largura total, limitado a 1280px e
            centralizado horizontalmente.
          </ComponentDescription>
        </ComponentHeader>

        <ComponentExample>
          <ExampleLabel>Padrão</ExampleLabel>
          <Container>
            <ContainerExample>Conteúdo dentro do container</ContainerExample>
          </Container>
        </ComponentExample>
      </ComponentSection>

      <ComponentSection>
        <ComponentHeader>
          <ComponentTitle>Botão</ComponentTitle>
          <ComponentDescription>
            Componente utilizado para ações e confirmações da aplicação.
          </ComponentDescription>
        </ComponentHeader>

        <ComponentExample>
          <ExampleLabel>Variantes</ExampleLabel>
          <ExampleGroup>
            <Button>Adicionar ao carrinho</Button>
            <Button variant="secondary">Ver detalhes</Button>
            <Button variant="neutral">Cancelar</Button>
          </ExampleGroup>
        </ComponentExample>

        <ComponentExample>
          <ExampleLabel>Desabilitados</ExampleLabel>
          <ExampleGroup>
            <Button disabled>Adicionar ao carrinho</Button>
            <Button disabled variant="secondary">
              Ver detalhes
            </Button>
            <Button disabled variant="neutral">
              Cancelar
            </Button>
          </ExampleGroup>
        </ComponentExample>

        <ComponentExample>
          <ExampleLabel>Largura completa</ExampleLabel>
          <Button fullWidth>Continuar</Button>
        </ComponentExample>
      </ComponentSection>

      <ComponentSection>
        <ComponentHeader>
          <ComponentTitle>Card</ComponentTitle>
          <ComponentDescription>
            Componente composto para apresentar imagens, informações e ações.
          </ComponentDescription>
        </ComponentHeader>

        <ComponentExample>
          <ExampleLabel>Fallbacks</ExampleLabel>
          <CardExampleGrid>
            <Card>
              <CardHeader fallbackVariant="green" />
              <CardContent>
                <CardContentHeader>Sabor &amp; Brasa</CardContentHeader>
                <CardContentDescription>
                  Pratos preparados com ingredientes frescos e muito sabor.
                </CardContentDescription>
                <Badge circleColor="#8FD38D" variant="neutral">
                  Aberto agora
                </Badge>
              </CardContent>
              <CardFooter>
                <Button fullWidth>Ver restaurante</Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader fallbackVariant="red" />
              <CardContent>
                <CardContentHeader>Cozinha Italiana</CardContentHeader>
                <CardContentDescription>
                  Massas artesanais e receitas tradicionais.
                </CardContentDescription>
              </CardContent>
              <CardFooter>
                <Button fullWidth variant="secondary">
                  Ver restaurante
                </Button>
              </CardFooter>
            </Card>

            <Card gap={12} padding={12}>
              <CardHeader aspectRatio="square" fallbackVariant="yellow" />
              <CardContent>
                <CardContentHeader>Doces da Casa</CardContentHeader>
                <CardContentDescription>
                  Sobremesas especiais para todos os momentos.
                </CardContentDescription>
              </CardContent>
              <CardFooter>
                <Button fullWidth variant="neutral">
                  Ver restaurante
                </Button>
              </CardFooter>
            </Card>
          </CardExampleGrid>
        </ComponentExample>
      </ComponentSection>

      <ComponentSection>
        <ComponentHeader>
          <ComponentTitle>Stats</ComponentTitle>
          <ComponentDescription>
            Componente utilizado para apresentar números e informações
            resumidas.
          </ComponentDescription>
        </ComponentHeader>

        <ComponentExample>
          <ExampleLabel>Exemplos</ExampleLabel>
          <ExampleGroup>
            <Stats value="4,9" label="Avaliação" />
            <Stats value="30–45 min" label="Tempo de entrega" />
            <Stats value="R$ 5,90" label="Taxa de entrega" />
          </ExampleGroup>
        </ComponentExample>
      </ComponentSection>

      <ComponentSection>
        <ComponentHeader>
          <ComponentTitle>Badge</ComponentTitle>
          <ComponentDescription>
            Componente utilizado para destacar categorias, estados e informações
            curtas.
          </ComponentDescription>
        </ComponentHeader>

        <ComponentExample>
          <ExampleLabel>Variantes</ExampleLabel>
          <ExampleGroup>
            <Badge>Mais vendido</Badge>
            <Badge variant="neutral">Entrega grátis</Badge>
            <Badge variant="highlight">4,9</Badge>
          </ExampleGroup>
        </ComponentExample>

        <ComponentExample>
          <ExampleLabel>Com círculo</ExampleLabel>
          <ExampleGroup>
            <Badge circleColor="#EF5A46">Em destaque</Badge>
            <Badge circleColor="#8FD38D" variant="neutral">
              Aberto agora
            </Badge>
          </ExampleGroup>
        </ComponentExample>
      </ComponentSection>
    </PreviewContainer>
  );
}
