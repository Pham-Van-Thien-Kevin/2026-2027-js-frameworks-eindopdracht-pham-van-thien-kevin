import { GALLERY_VIEWS } from '@/config/images'
import type { CompanyValue, LabTechnology } from '@/types/about'

export const STORY_PARAGRAPHS = [
  'It began with a simple frustration: gaming chairs that looked loud and felt tired within a year. We wanted seats that would hold up through long evenings and still look calm in a living room.',
  'So we started visiting makers, from small workshops to established studios, and sitting in everything. Most chairs did not make the cut. The ones that did share a few things: honest materials, adjustments that matter and a build that lasts.',
  'Today the collection is deliberately small. Every chair is one we would put in our own homes.',
]

export const COMPANY_VALUES: CompanyValue[] = [
  {
    title: 'Honest materials',
    text: 'Leather that ages well, fabric that breathes and foam that keeps its shape. If a material is only there to look good in a photo, it does not belong in the collection.',
    view: GALLERY_VIEWS.stitching,
  },
  {
    title: 'Quiet engineering',
    text: 'Mechanisms that move smoothly and lock firmly. Support you can adjust, armrests that follow you and a recline you will actually use.',
    view: GALLERY_VIEWS.back,
  },
  {
    title: 'Made for real rooms',
    text: 'A chair spends more time in your room than in a showroom. We choose designs that look calm next to a desk, a bookcase or a sofa.',
    view: GALLERY_VIEWS.office,
  },
]

export const LAB_TECHNOLOGIES: LabTechnology[] = [
  {
    title: 'Memory foam support',
    text: 'We tested foams of different densities to find one that softens with body heat and slowly returns to shape when you stand up. It now shapes the head pillows in the collection.',
    keyword: 'memory foam',
    view: {
      file: 'memory-foam.jpg',
      description: 'Grey memory foam slowly recovering from a handprint',
    },
  },
  {
    title: 'Cold-cure foam seats',
    text: 'Foam moulded at a low temperature keeps an even, open cell structure. In our compression tests it kept its height far longer than standard moulded foam.',
    keyword: 'cold-cure',
    view: {
      file: 'cold-cure-foam.jpg',
      description: 'Cross section of a cold-cure foam seat with an even cell structure',
    },
  },
  {
    title: 'Breathable mesh',
    text: 'We measured heat build-up during long sessions and worked with makers on a tensioned mesh that lets air move through the chair without losing support.',
    keyword: 'mesh',
    view: {
      file: 'breathable-mesh.jpg',
      description: 'Tensioned black mesh with light shining through the weave',
    },
  },
  {
    title: 'Adjustable lumbar support',
    text: 'Our posture studies showed that support at the lower back matters more than any other adjustment. Every lumbar system we approve can be set to your height.',
    keyword: 'lumbar',
    view: {
      file: 'lumbar-support.jpg',
      description: 'Adjustable lumbar support on the back of an ergonomic chair',
    },
  },
]
