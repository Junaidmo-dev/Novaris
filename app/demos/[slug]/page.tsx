import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { DemoExperience } from '@/components/site/demo-experience'
import { EducationDemo } from '@/components/site/education-demo'
import { PageIntro } from '@/components/site/shared-sections'
const demos:Record<string,{title:string,description:string}> = {'civic-platform':{title:'Novaris Civic Digital Platform',description:'Explore a fictional municipal digital experience.'},'education-intelligence':{title:'Novaris Education Intelligence',description:'Explore an illustrative education data dashboard.'},'enterprise-data-intelligence':{title:'Enterprise Data Intelligence',description:'Explore a reference view of enterprise data pipelines.'},'ai-knowledge-assistant':{title:'AI Knowledge Assistant',description:'Explore a scripted knowledge assistant concept.'}}
type Props = {params:Promise<{slug:string}>}
export function generateStaticParams(){return Object.keys(demos).map(slug=>({slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{const demo=demos[(await params).slug];return demo?{title:demo.title,description:demo.description}:{}}
export default async function DemoPage({params}:Props){const slug=(await params).slug; const demo=demos[slug];if(!demo)notFound();if(slug==='education-intelligence')return <main><EducationDemo/></main>;return <main><PageIntro eyebrow="Solution demonstration" title={demo.title} description={demo.description}/><DemoExperience kind={slug}/></main>}
