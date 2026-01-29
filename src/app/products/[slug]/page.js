import { notFound } from 'next/navigation'
import ProductDetail from '@/components/ProductDetail'

export async function generateStaticParams() {
  const products = [
    'tirzepatide', 'semaglutide', 'retatrutide', 'nad+', 'bpc-157', 'tb-500',
    'bpc-157-tb-500', 'bpc-157-tb-500-ghk-cu', 'ghk-cu', 'cjc-1295', 'sermorelin',
    'tesamorelin', 'ipamorelin', 'cjc-1295-ipamorelin', 'pt-141', 'aod-9604',
    'igf-1-lr3', 'mots-c', 'glutathione', 'hgh', 'melanotan-ii'
  ]
  return products.map((slug) => ({ slug }))
}

const productsData = {
  'tirzepatide': {
    name: 'Tirzepatide',
    fullDescription: 'Tirzepatide is a dual GIP/GLP-1 receptor agonist that represents a breakthrough in metabolic health. By mimicking two natural hormones, it provides powerful effects on blood sugar control and weight loss.',
    benefits: [
      'Significant and sustained weight loss',
      'Improved blood sugar control',
      'Reduced appetite and caloric intake',
      'Enhanced metabolic function',
      'Cardiovascular benefits'
    ],
    strength: '30mg, 40mg, 60mg',
    category: 'Weight Management',
    warnings: ['Consult healthcare provider before use', 'Not for use during pregnancy', 'Monitor blood sugar levels'],
    usage: 'Subcutaneous injection as directed by healthcare provider.',
    storage: 'Refrigerate at 2-8°C. Do not freeze.'
  },
  'semaglutide': {
    name: 'Semaglutide',
    fullDescription: 'Semaglutide is a GLP-1 receptor agonist approved for weight loss and type 2 diabetes management. It works by mimicking the intestinal hormone GLP-1 to regulate appetite and blood sugar.',
    benefits: [
      'Effective weight management',
      'Blood sugar regulation',
      'Reduced appetite',
      'Improved HbA1c levels',
      'Cardiovascular risk reduction'
    ],
    strength: '5mg, 10mg',
    category: 'Weight Management',
    warnings: ['Thyroid C-cell tumor risk', 'Pancreatitis risk', 'Gallbladder disease risk'],
    usage: 'Weekly subcutaneous injection as prescribed.',
    storage: 'Refrigerate at 2-8°C. Protect from light.'
  },
  'retatrutide': {
    name: 'Retatrutide',
    fullDescription: 'Retatrutide is a triple receptor agonist targeting GIP, GLP-1, and glucagon receptors. This unique mechanism offers unprecedented weight loss results and metabolic benefits.',
    benefits: [
      'Triple receptor action for maximum effect',
      'Significant weight reduction',
      'Improved insulin sensitivity',
      'Metabolic health improvement',
      'Potential for obesity treatment'
    ],
    strength: '20mg, 30mg',
    category: 'Weight Management',
    warnings: ['Thyroid tumor risk', 'GI side effects', 'Consult physician'],
    usage: 'Weekly injection as directed by healthcare provider.',
    storage: 'Refrigerate at 2-8°C.'
  },
  'nad+': {
    name: 'NAD+',
    fullDescription: 'NAD+ (Nicotinamide Adenine Dinucleotide) is an essential coenzyme involved in cellular energy production, DNA repair, and anti-aging processes. Levels decline with age.',
    benefits: [
      'Cellular energy production',
      'DNA repair and maintenance',
      'Anti-aging and longevity support',
      'Cognitive function improvement',
      'Metabolic health support'
    ],
    strength: '500mg',
    category: 'Anti-Aging',
    warnings: ['May cause flushing', 'Consult if pregnant/nursing', 'Monitor blood pressure'],
    usage: 'As directed by healthcare provider.',
    storage: 'Refrigerate after reconstitution.'
  },
  'bpc-157': {
    name: 'BPC-157',
    fullDescription: 'BPC-157 is a synthetic peptide derived from Body Protection Compound. It has shown remarkable healing properties for muscles, tendons, ligaments, and gastrointestinal tissue.',
    benefits: [
      'Accelerated tissue repair',
      'Muscle and tendon healing',
      'Gut health improvement',
      'Reduced inflammation',
      'Enhanced recovery from injuries'
    ],
    strength: '10mg',
    category: 'Recovery',
    warnings: ['Not for use during pregnancy', 'Consult healthcare provider', 'Monitor for interactions'],
    usage: 'Subcutaneous or oral as directed.',
    storage: 'Refrigerate at 2-8°C.'
  },
  'tb-500': {
    name: 'TB-500',
    fullDescription: 'TB-500 (Thymosin Beta-4) is a peptide known for its powerful tissue repair and anti-inflammatory properties. It promotes cell migration, proliferation, and differentiation.',
    benefits: [
      'Enhanced tissue repair',
      'Reduced inflammation',
      'Improved recovery time',
      'Increased flexibility',
      'Cartilage and tendon support'
    ],
    strength: '10mg',
    category: 'Recovery',
    warnings: ['Consult physician', 'Not for use during pregnancy', 'Monitor healing progress'],
    usage: 'Subcutaneous injection as directed.',
    storage: 'Refrigerate at 2-8°C.'
  },
  'bpc-157-tb-500': {
    name: 'BPC-157/TB-500',
    fullDescription: 'The "Wolverine Stack" combines two of the most powerful healing peptides for maximum tissue repair and recovery. This synergistic blend addresses multiple pathways of healing.',
    benefits: [
      'Maximum tissue repair',
      'Combined anti-inflammatory effects',
      'Accelerated recovery',
      'Muscle and tendon healing',
      'Joint health support'
    ],
    strength: '10mg/10mg',
    category: 'Recovery',
    warnings: ['Consult healthcare provider', 'Not during pregnancy', 'Monitor for side effects'],
    usage: 'Subcutaneous injection as directed.',
    storage: 'Refrigerate at 2-8°C.'
  },
  'bpc-157-tb-500-ghk-cu': {
    name: 'BPC-157/TB-500/GHK-Cu',
    fullDescription: 'The "Glow Protocol" combines healing peptides with copper peptide for comprehensive tissue repair, skin rejuvenation, and anti-aging effects.',
    benefits: [
      'Skin rejuvenation and elasticity',
      'Comprehensive tissue repair',
      'Anti-aging effects',
      'Collagen production',
      'Wound healing enhancement'
    ],
    strength: '10mg/10mg/50mg',
    category: 'Anti-Aging',
    warnings: ['Consult physician', 'Not during pregnancy', 'Allergy to copper sensitivity'],
    usage: 'Subcutaneous injection as directed.',
    storage: 'Refrigerate at 2-8°C.'
  },
  'ghk-cu': {
    name: 'GHK-Cu',
    fullDescription: 'GHK-Cu (Copper Peptide) is a naturally occurring copper complex with powerful effects on skin health, wound healing, and tissue regeneration.',
    benefits: [
      'Stimulates collagen production',
      'Reduces fine lines and wrinkles',
      'Promotes hair growth',
      'Anti-inflammatory effects',
      'Skin firming and tightening'
    ],
    strength: '75mg',
    category: 'Anti-Aging',
    warnings: ['Copper sensitivity', 'Consult if pregnant', 'Monitor for reactions'],
    usage: 'Topical or subcutaneous as directed.',
    storage: 'Refrigerate at 2-8°C.'
  },
  'cjc-1295': {
    name: 'CJC-1295',
    fullDescription: 'CJC-1295 is a Growth Hormone Releasing Hormone (GHRH) analog that stimulates natural GH production. It promotes muscle growth, fat loss, and recovery.',
    benefits: [
      'Increased growth hormone release',
      'Muscle growth and development',
      'Fat loss and metabolism',
      'Improved recovery',
      'Better sleep quality'
    ],
    strength: '5mg',
    category: 'Performance',
    warnings: ['Consult healthcare provider', 'Not for competitive athletes', 'Monitor GH levels'],
    usage: 'Subcutaneous injection as directed.',
    storage: 'Refrigerate at 2-8°C.'
  },
  'sermorelin': {
    name: 'Sermorelin',
    fullDescription: 'Sermorelin is a GHRH analog that stimulates the pituitary gland to release growth hormone. It offers anti-aging and performance benefits with a natural approach.',
    benefits: [
      'GH stimulation',
      'Anti-aging support',
      'Muscle preservation',
      'Improved body composition',
      'Enhanced recovery'
    ],
    strength: '10mg',
    category: 'Performance',
    warnings: ['Consult physician', 'Not for use during pregnancy', 'Monitor thyroid function'],
    usage: 'Subcutaneous injection before bed.',
    storage: 'Refrigerate at 2-8°C.'
  },
  'tesamorelin': {
    name: 'Tesamorelin',
    fullDescription: 'Tesamorelin is a GHRH analog specifically designed to promote fat loss, particularly in the abdominal region. It targets visceral fat reduction.',
    benefits: [
      'Targeted fat loss',
      'Reduced visceral fat',
      'Improved body composition',
      'Metabolic benefits',
      'GH enhancement'
    ],
    strength: '10mg',
    category: 'Weight Management',
    warnings: ['Consult healthcare provider', 'Not during pregnancy', 'Monitor glucose levels'],
    usage: 'Subcutaneous injection as directed.',
    storage: 'Refrigerate at 2-8°C.'
  },
  'ipamorelin': {
    name: 'Ipamorelin',
    fullDescription: 'Ipamorelin is a selective GH secretagogue that stimulates growth hormone release with minimal side effects. It supports muscle growth and fat loss.',
    benefits: [
      'GH release stimulation',
      'Muscle growth',
      'Fat metabolism',
      'Improved recovery',
      'Minimal side effects'
    ],
    strength: '5mg',
    category: 'Performance',
    warnings: ['Consult physician', 'Not for competitive athletes', 'Monitor hormone levels'],
    usage: 'Subcutaneous injection as directed.',
    storage: 'Refrigerate at 2-8°C.'
  },
  'cjc-1295-ipamorelin': {
    name: 'CJC-1295/Ipamorelin',
    fullDescription: 'This powerful peptide stack combines CJC-1295 and Ipamorelin for synergistic GH release. A popular choice for body composition and recovery.',
    benefits: [
      'Stacked GH support',
      'Maximum muscle growth',
      'Enhanced recovery',
      'Fat loss optimization',
      'Improved sleep'
    ],
    strength: '5mg/5mg',
    category: 'Performance',
    warnings: ['Consult healthcare provider', 'Not for competitive athletes', 'Monitor GH/IGF-1 levels'],
    usage: 'Subcutaneous injection as directed.',
    storage: 'Refrigerate at 2-8°C.'
  },
  'pt-141': {
    name: 'PT-141',
    fullDescription: 'PT-141 (Bremelanotide) is a peptide that works on the nervous system to enhance sexual function and libido. Unlike other options, it works through central mechanisms.',
    benefits: [
      'Enhanced libido',
      'Improved sexual function',
      'Mood enhancement',
      'Increased sexual desire',
      'Fast-acting effects'
    ],
    strength: '10mg',
    category: 'Sexual Health',
    warnings: ['Not for those with cardiovascular issues', 'Consult physician', 'May increase blood pressure'],
    usage: 'Subcutaneous injection as directed.',
    storage: 'Refrigerate at 2-8°C.'
  },
  'aod-9604': {
    name: 'AOD-9604',
    fullDescription: 'AOD-9604 is a modified fragment of HGH designed specifically for fat metabolism. It regulates lipolysis without the growth effects of full HGH.',
    benefits: [
      'Fat burning',
      'Metabolism regulation',
      'Reduced body fat',
      'No growth effects',
      'Weight management support'
    ],
    strength: '5mg',
    category: 'Weight Management',
    warnings: ['Consult healthcare provider', 'Not during pregnancy', 'Monitor weight loss progress'],
    usage: 'Subcutaneous injection as directed.',
    storage: 'Refrigerate at 2-8°C.'
  },
  'igf-1-lr3': {
    name: 'IGF-1 LR3',
    fullDescription: 'IGF-1 LR3 (Insulin-like Growth Factor-1 Long R3) is a potent anabolic peptide that promotes muscle growth and recovery. It is more stable and longer-acting than native IGF-1.',
    benefits: [
      'Muscle hypertrophy',
      'Enhanced anabolism',
      'Improved recovery',
      'Increased protein synthesis',
      'Muscle repair'
    ],
    strength: '1mg',
    category: 'Performance',
    warnings: ['Not for competitive athletes', 'Consult physician', 'Monitor blood glucose'],
    usage: 'Subcutaneous injection post-workout.',
    storage: 'Refrigerate at 2-8°C.'
  },
  'mots-c': {
    name: 'MOTS-C',
    fullDescription: 'MOTS-C is a mitochondrial-derived peptide that plays a crucial role in metabolic regulation. It has shown benefits for weight management and metabolic health.',
    benefits: [
      'Mitochondrial health',
      'Metabolic regulation',
      'Weight management',
      'Energy production',
      'Insulin sensitivity'
    ],
    strength: '20mg',
    category: 'Energy',
    warnings: ['Consult healthcare provider', 'Not during pregnancy', 'Monitor metabolic markers'],
    usage: 'Subcutaneous injection as directed.',
    storage: 'Refrigerate at 2-8°C.'
  },
  'glutathione': {
    name: 'Glutathione',
    fullDescription: 'Glutathione is the body\'s master antioxidant. This tripeptide supports detoxification, immune health, and skin brightening.',
    benefits: [
      'Powerful antioxidant support',
      'Detoxification',
      'Immune system support',
      'Skin brightening',
      'Reduced oxidative stress'
    ],
    strength: '1500mg',
    category: 'Anti-Aging',
    warnings: ['Consult if pregnant/nursing', 'May affect certain medications', 'Monitor liver function'],
    usage: 'As directed by healthcare provider.',
    storage: 'Refrigerate after reconstitution.'
  },
  'hgh': {
    name: 'HGH',
    fullDescription: 'Human Growth Hormone (HGH) is essential for growth, metabolism, and body composition. Our HGH supports natural hormone levels for optimal health.',
    benefits: [
      'Muscle growth',
      'Fat loss',
      'Anti-aging effects',
      'Improved energy',
      'Better body composition'
    ],
    strength: '15iu, 36iu',
    category: 'Performance',
    warnings: ['Requires prescription', 'Not for competitive athletes', 'Monitor for side effects'],
    usage: 'Subcutaneous injection as prescribed.',
    storage: 'Refrigerate at 2-8°C. Protect from light.'
  },
  'melanotan-ii': {
    name: 'Melanotan II',
    fullDescription: 'Melanotan II is known as the "Barbie peptide" for its tanning and libido-enhancing effects. It stimulates melanin production for natural-looking tan.',
    benefits: [
      'Skin tanning',
      'Melanin production',
      'Libido enhancement',
      'Reduced sun exposure needed',
      'UV protection support'
    ],
    strength: '10mg',
    category: 'Skin',
    warnings: ['May increase blood pressure', 'Consult physician', 'Not during pregnancy', 'Monitor skin changes'],
    usage: 'Subcutaneous injection as directed.',
    storage: 'Refrigerate at 2-8°C.'
  }
}

export default async function ProductPage({ params }) {
  const slug = params.slug
  const product = productsData[slug]

  if (!product) {
    return (
      <div className="pt-24 pb-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <a href="/products" className="text-primary-600 hover:underline">Back to Products</a>
        </div>
      </div>
    )
  }

  return <ProductDetail product={product} slug={slug} />
}
