import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Hello, my name is Ronian E. Gulles. I am currently a third-year BS Information Technology student at the University of the Assumption. As an IT student, I enjoy exploring different aspects of technology, like deepening my knowledge in programming languages. Outside the classroom, I also have hobbies such as reading comics and books, playing games, listening to music every time I do my homework, and I also love eating. My favorite music currently is "Nothing" by Bruno Major, and my favorite food is Adobo. Five years from now, I see myself working in the IT field, having improved my skills and continuing to improve them. I also envision myself making different projects that have a purpose.
        </p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}