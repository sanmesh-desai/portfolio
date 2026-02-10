export interface Project {
    id: number,
    slug: string,
    title: string,
    description: string,
    tech: string[],
    github: string,
    live: string,
    image?: string
}


export const projects: Project[] = [
    {
        id: 1,
        slug: "e-commerce platform",
        title: "Forever E-Commerce Platform",
        description: "Full-Stack e-commerce platform with user authentication project management, and checkout flow.",
        tech: ["React js", "Node.js", "MongoDB", "Stripe"],
        github: "https://github.com/sanmeshdesai/forever-ecommerce-platform",
        live: "https://forever-ecommerce-platform-zeta.vercel.app/",
        image: "/projects/e-commerce.png"
    },
    {
        id: 2,
        slug: "saas dashboard",
        title: "Dashboard",
        description: "Full-Stack platform.",
        tech: ["React js", "Node.js", "MongoDB"],
        github: "https://github.com/sanmeshdesai/forever-ecommerce-platform",
        live: "https://forever-ecommerce-platform-zeta.vercel.app/",
        image: "/projects/e-commerce.png"
    }
];