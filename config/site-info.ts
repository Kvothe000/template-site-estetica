// src/config/site-info.ts

export const siteConfig = {
  businessName: "Lumière Estética Avançada",
  phone: "(51) 99888-7777",
  address: "Av. Wenceslau Escobar, 1800 - Porto Alegre",
  email: "contato@lumiereestetica.com.br",
  
  instagram: "@lumiere.estetica",
  facebook: "lumiereestetica",
  googleMapsLink: "LinkDoMapsAqui",
  
  // Embed do Google Maps (Exemplo genérico)
  contact: {
    title: "Agende sua Avaliação",
    subtitle: "Venha conhecer nosso espaço e realçar sua beleza natural.",
    openingHours: "Segunda a Sábado: 9h às 19h",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?..." 
  },

  hero: {
    title: "Sua melhor versão começa aqui",
    subtitle: "Tratamentos estéticos de alta performance com tecnologia de ponta e resultados naturais.",
    buttonText: "Agendar Avaliação Gratuita",
    backgroundImage: "/gallery/hero-estetica.jpg" // Vamos baixar essa foto
  },
  
  about: {
    title: "Excelência em Estética",
    description: "Na Lumière, unimos ciência e arte para entregar resultados que elevam sua autoestima. Nossa equipe é formada por biomédicas e esteticistas certificadas internacionalmente.",
    image: "/gallery/about-estetica.jpg",
    features: [
      "Tecnologia de última geração",
      "Protocolos exclusivos", 
      "Produtos premium",
      "Ambiente relaxante e privativo"
    ]
  },
  
  services: {
    title: "Nossos Protocolos",
    items: [
      {
        title: "Harmonização Facial",
        description: "Preenchimento, Botox e Bioestimuladores para rejuvenescer com naturalidade."
      },
      {
        title: "Botox (Toxina Botulínica)",
        description: "Prevenção e tratamento de rugas de expressão para um rosto mais leve."
      },
      {
        title: "Bioestimuladores de Colágeno",
        description: "Recupere a firmeza da pele do rosto e corpo com Sculptra e Radiesse."
      },
      {
        title: "Limpeza de Pele Premium",
        description: "Higienização profunda com hidratação e revitalização."
      }
    ]
  },

  team: {
    title: "Especialistas em Beleza",
    members: [
      {
        name: "Dra. Juliana Costa",
        role: "Biomédica Esteta",
        crefito: "CRBM 1234",
        image: "/team/member-estetica-1.jpg"
      },
      {
        name: "Camila Rocha",
        role: "Esteticista Facial",
        crefito: "Técnica Certificada",
        image: "/team/member-estetica-2.jpg"
      }
    ]
  },

  testimonials: {
    title: "Histórias de Transformação",
    items: [
      {
        name: "Amanda Souza",
        role: "Harmonização Facial",
        quote: "Amei o resultado! Ficou super natural, exatamente como eu queria. A Dra. Juliana é uma artista.",
        image: ""
      },
      {
        name: "Beatriz Lima",
        role: "Botox Preventivo",
        quote: "Faço meu botox aqui há 2 anos e não troco. Atendimento impecável e mão super leve.",
        image: ""
      },
      {
        name: "Carla Mendes",
        role: "Tratamento Corporal",
        quote: "Fiz o protocolo de bioestimulador e minha pele mudou completamente. Recomendo!",
        image: ""
      }
    ]
  }
}