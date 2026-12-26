import { defineArrayMember, defineField, defineType } from 'sanity'

export const promptBlock = defineType({
  name: 'promptBlock', title: 'Copy-ready prompt', type: 'object',
  fields: [
    defineField({ name: 'label', title: 'Label', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'model', title: 'Model', type: 'string', initialValue: 'Universal',
      options: { list: ['Universal', 'Seedance 2.0', 'Kling', 'Veo', 'Runway', 'Sora'] },
    }),
    defineField({
      name: 'format', title: 'Format', type: 'string', initialValue: 'Text',
      options: { list: ['Text', 'JSON', 'Markdown'] },
    }),
    defineField({ name: 'promptText', title: 'Prompt text', type: 'text', rows: 9, validation: (rule) => rule.required() }),
    defineField({
      name: 'variables', title: 'Variables', type: 'array', of: [
        defineArrayMember({ type: 'object', fields: [
          defineField({ name: 'name', title: 'Variable', type: 'string', validation: (rule) => rule.required() }),
          defineField({ name: 'description', title: 'Description', type: 'string', validation: (rule) => rule.required() }),
        ] }),
      ],
    }),
  ],
  preview: { select: { title: 'label', subtitle: 'model' } },
})

export const faqItem = defineType({
  name: 'faqItem', title: 'FAQ item', type: 'object',
  fields: [
    defineField({ name: 'question', title: 'Question', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'answer', title: 'Answer', type: 'text', rows: 4, validation: (rule) => rule.required() }),
  ],
  preview: { select: { title: 'question' } },
})
