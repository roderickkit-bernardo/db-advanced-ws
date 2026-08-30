import type { ReactNode } from "react";
import clsx from "clsx";
import Heading from "@theme/Heading";
import styles from "./styles.module.css";

type FeatureItem = {
  title: string;
  Svg: React.ComponentType<React.ComponentProps<"svg">>;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: "Module 1 - Query Optimization",
    Svg: require("@site/static/img/os/module1.svg").default,
    description: <></>,
  },
  {
    title: "Module 2 - Advanced Indexing",
    Svg: require("@site/static/img/os/module2.svg").default,
    description: <></>,
  },
  {
    title: "Module 3 - Partitioning and Sharding",
    Svg: require("@site/static/img/os/module3.svg").default,
    description: <></>,
  },
  {
    title: "Module 4 - High Availability and Replication",
    Svg: require("@site/static/img/os/module4.svg").default,
    description: <></>,
  },
  {
    title: "Module 5 - Advanced Transactions and Concurrency",
    Svg: require("@site/static/img/os/module5.svg").default,
    description: <></>,
  },
  {
    title: "Module 6 - Security and Compliance",
    Svg: require("@site/static/img/os/module6.svg").default,
    description: <></>,
  },
  {
    title: "Module 7 - NoSQL Overview",
    Svg: require("@site/static/img/os/module6.svg").default,
    description: <></>,
  },
  {
    title: "Module 8 - Cloud Databases and DevOps Integration",
    Svg: require("@site/static/img/os/module6.svg").default,
    description: <></>,
  },  
];

function Feature({ title, Svg, description }: FeatureItem) {
  return (
    <div className={clsx("col col--4")}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
