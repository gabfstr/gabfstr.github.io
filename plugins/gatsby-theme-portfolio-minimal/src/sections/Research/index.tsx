import React from 'react';
import { Animation } from '../../components/Animation';
import { Section } from '../../components/Section';
import { ResearchProject } from '../../components/ResearchProject';
import { useLocalDataSource } from './data';
import { PageSection } from '../../types';

export function ResearchSection(props: PageSection): React.ReactElement {
    const response = useLocalDataSource();
    const projects = (response.allResearchJson.nodes[0]?.projects ?? []).filter((project) => project.visible);

    return (
        <Animation type="fadeUp">
            <Section anchor={props.sectionId} heading={props.heading}>
                {projects.map((project, key) => (
                    <ResearchProject key={key} index={key} data={project} />
                ))}
            </Section>
        </Animation>
    );
}
