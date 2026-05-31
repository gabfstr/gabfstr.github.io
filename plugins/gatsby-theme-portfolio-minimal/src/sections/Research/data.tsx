import { graphql, useStaticQuery } from 'gatsby';
import { ResearchProject } from '../../components/ResearchProject';

interface ResearchSectionQueryResult {
    allResearchJson: {
        nodes: {
            projects: ResearchProject[];
        }[];
    };
}

export const useLocalDataSource = (): ResearchSectionQueryResult => {
    return useStaticQuery(graphql`
        query ResearchSectionQuery {
            allResearchJson {
                nodes {
                    projects {
                        visible
                        title
                        venue
                        hoverGif {
                            publicURL
                        }
                        bibtex
                        authors {
                            name
                            link
                            highlight
                        }
                        image {
                            alt
                            linkTo
                            objectFit
                            src {
                                childImageSharp {
                                    gatsbyImageData(width: 800, placeholder: BLURRED)
                                }
                            }
                        }
                        links {
                            label
                            url
                        }
                    }
                }
            }
        }
    `);
};
