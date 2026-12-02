export interface Profile {
  name: string
  title: string
  headline: string
  headlineSuffix: string
  about: string
  photo: string
  cvAvailable: boolean
  cvUrl: string
  whatsapp: string
  contacts: {
    github: string
    linkedin: string
    email: string
  }
  stack: {
    languages: string[]
    frameworks: string[]
    styles: string[]
  }
  projects: {
    title: string
    description: string
    url: string
  }[]
  terminal: {
    help: string[]
    aliases: Record<string, string>
  }
  chat: {
    participants: string[]
    messages: {
      from: string
      text: string
      delay: number
    }[]
  }
  trash: {
    title: string
    size: string
    date: string
    content: string
  }[]
}

// TODO(profile)
export const profile: Profile = {
  name: 'TODO(profile)',
  title: 'TODO(profile)',
  headline: 'TODO(profile)',
  headlineSuffix: 'há 10 anos.',
  about: 'TODO(profile)',
  photo: '',
  cvAvailable: false,
  cvUrl: 'TODO(profile)',
  whatsapp: 'TODO(profile)',
  contacts: {
    github: 'TODO(profile)',
    linkedin: 'TODO(profile)',
    email: 'TODO(profile)',
  },
  stack: {
    languages: ['TODO(profile)'],
    frameworks: ['TODO(profile)'],
    styles: ['TODO(profile)'],
  },
  projects: [
    {
      title: 'TODO(profile)',
      description: 'TODO(profile)',
      url: 'TODO(profile)',
    },
  ],
  terminal: {
    help: ['TODO(profile)'],
    aliases: {
      ls: 'TODO(profile)',
    },
  },
  chat: {
    participants: ['TODO(profile)', 'TODO(profile)', 'TODO(profile)'],
    messages: Array.from({ length: 11 }, (_, i) => ({
      from: 'TODO(profile)',
      text: `TODO(profile) ${i}`,
      delay: 1000,
    })),
  },
  trash: Array.from({ length: 4 }, (_, i) => ({
    title: `TODO(profile) ${i}`,
    size: 'TODO(profile)',
    date: 'TODO(profile)',
    content: 'TODO(profile)',
  })),
}
