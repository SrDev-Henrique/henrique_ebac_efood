"use client";

import { slideFromLeft, slideFromRight, viewportOnce } from "@/styles/motion";
import {
  EditorialContainer,
  EditorialContent,
  EditorialDescription,
  EditorialEyebrow,
  EditorialSection,
  EditorialTitle,
  Phone,
  PhoneAction,
  PhoneCard,
  PhoneCardImage,
  PhoneGreeting,
  PhoneLine,
  PhoneSpeaker,
} from "./styles";

export function EditorialExperience() {
  return (
    <EditorialSection>
      <EditorialContainer>
        <EditorialContent
          initial="hidden"
          variants={slideFromLeft}
          viewport={viewportOnce}
          whileInView="visible"
        >
          <EditorialEyebrow>Experiência sem atrito</EditorialEyebrow>
          <EditorialTitle>
            Do pedido ao recebimento com acabamento de concierge.
          </EditorialTitle>
          <EditorialDescription>
            Interface mais limpa, rastreamento mais elegante e recomendações que
            parecem feitas para o seu momento.
          </EditorialDescription>
        </EditorialContent>

        <Phone
          aria-label="Prévia da experiência do aplicativo"
          initial="hidden"
          variants={slideFromRight}
          viewport={viewportOnce}
          whileInView="visible"
        >
          <PhoneSpeaker aria-hidden="true" />
          <PhoneGreeting>Boa noite, Henrique</PhoneGreeting>
          <PhoneCard>
            <PhoneCardImage />
            <PhoneLine $width="72%" />
            <PhoneLine $width="46%" />
          </PhoneCard>
          <PhoneAction />
        </Phone>
      </EditorialContainer>
    </EditorialSection>
  );
}
