import Image from "next/image";
import "./anniversary.css";

export function Anniversary() {
  return (
    <section className="creatox-anniversary" aria-label="Creatox seventh anniversary">
      <Image
        src="/images/7%20yrs%20grid%20copy.jpg.jpeg"
        alt="Creatox Sevelution: 7 years of creativity and growth. Evolving together, creating tomorrow. Human creativity, amplified by AI. One journey, infinite possibilities."
        width={3240}
        height={1440}
        sizes="100vw"
        quality={72}
      />
    </section>
  );
}
