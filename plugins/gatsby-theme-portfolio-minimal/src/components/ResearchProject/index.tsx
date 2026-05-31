import React from 'react';
import ReactDOM from 'react-dom';
import { GatsbyImage } from 'gatsby-plugin-image';
import { Animation } from '../Animation';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { ImageObject } from '../../types';
import * as classes from './style.module.css';

interface Author {
    name: string;
    link?: string;
    highlight?: boolean;
}

interface ResearchLink {
    label: string;
    url?: string;
}

export interface ResearchProject {
    title: string;
    authors?: Author[];
    venue?: string;
    image: ImageObject & { linkTo?: string };
    hoverGif?: { publicURL: string | null } | null;
    links?: ResearchLink[];
    bibtex?: string;
    visible: boolean;
}

interface ResearchProjectProps {
    data: ResearchProject;
    index: number;
}

export function ResearchProject(props: ResearchProjectProps): React.ReactElement {
    const isDesktopBreakpoint = useMediaQuery('(min-width: 992px)');
    const { title, authors, venue, image, hoverGif, links, bibtex } = props.data;
    const hoverGifUrl = hoverGif?.publicURL || undefined;

    const [showBibtex, setShowBibtex] = React.useState(false);
    const [copied, setCopied] = React.useState(false);

    // Buttons with an empty/missing url auto-hide (e.g. arXiv before the paper is posted).
    const visibleLinks = (links || []).filter((link) => link.url && link.url.length > 0);
    // The title links to the project page (falls back to the image link if not set).
    const projectUrl = visibleLinks.find((link) => link.label === 'Project Page')?.url || image.linkTo;

    // Close the BibTeX popup on Escape.
    React.useEffect(() => {
        if (!showBibtex) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setShowBibtex(false);
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [showBibtex]);

    const handleCopy = () => {
        if (!bibtex || typeof navigator === 'undefined' || !navigator.clipboard) return;
        navigator.clipboard.writeText(bibtex).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    const imageContent = (
        <div className={classes.ImageWrapper}>
            {image.src && (
                <GatsbyImage
                    className={classes.ImageInner}
                    imgClassName={classes.Image}
                    objectFit={image.objectFit || 'contain'}
                    image={image.src.childImageSharp.gatsbyImageData}
                    alt={image.alt || `Research project ${title}`}
                />
            )}
            {hoverGifUrl && (
                <img className={classes.HoverGif} src={hoverGifUrl} alt={image.alt || title} loading="lazy" />
            )}
        </div>
    );

    const bibtexModal = (
        <div className={classes.ModalBackdrop} onClick={() => setShowBibtex(false)}>
            <div className={classes.Modal} onClick={(event) => event.stopPropagation()}>
                <div className={classes.ModalHeader}>
                    <span className={classes.ModalTitle}>BibTeX</span>
                    <div className={classes.ModalActions}>
                        <button type="button" className={classes.CopyButton} onClick={handleCopy}>
                            {copied ? 'Copied!' : 'Copy'}
                        </button>
                        <button
                            type="button"
                            className={classes.ModalClose}
                            aria-label="Close"
                            onClick={() => setShowBibtex(false)}
                        >
                            &times;
                        </button>
                    </div>
                </div>
                <pre className={classes.BibtexPre}>{bibtex}</pre>
            </div>
        </div>
    );

    return (
        <>
            <Animation
                type="fadeUp"
                className={classes.ResearchProject}
                style={{
                    flexDirection: isDesktopBreakpoint && props.index % 2 === 0 ? 'row-reverse' : undefined,
                }}
            >
                <div className={classes.Details}>
                    <h4 className={classes.Title}>
                        {projectUrl ? (
                            <a
                                href={projectUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={classes.TitleLink}
                            >
                                {title}
                            </a>
                        ) : (
                            title
                        )}
                    </h4>
                    {authors && authors.length !== 0 && (
                        <p className={classes.Authors}>
                            {authors.map((author, key) => {
                                const authorClass = author.highlight ? classes.AuthorHighlight : classes.Author;
                                return (
                                    <React.Fragment key={key}>
                                        {author.link ? (
                                            <a
                                                href={author.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={authorClass}
                                            >
                                                {author.name}
                                            </a>
                                        ) : (
                                            <span className={authorClass}>{author.name}</span>
                                        )}
                                        {key < authors.length - 1 ? ', ' : ''}
                                    </React.Fragment>
                                );
                            })}
                        </p>
                    )}
                    {venue && <span className={classes.Venue}>{venue}</span>}
                    {(visibleLinks.length !== 0 || bibtex) && (
                        <div className={classes.Links}>
                            {visibleLinks.map((link, key) => (
                                <a
                                    key={key}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={classes.LinkPill}
                                >
                                    {link.label}
                                </a>
                            ))}
                            {bibtex && (
                                <button
                                    type="button"
                                    className={classes.LinkPill}
                                    onClick={() => setShowBibtex(true)}
                                >
                                    BibTeX
                                </button>
                            )}
                        </div>
                    )}
                </div>
                {image.src && image.linkTo ? (
                    <a
                        href={image.linkTo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${title} link`}
                        className={classes.ImageLink}
                    >
                        {imageContent}
                    </a>
                ) : (
                    imageContent
                )}
            </Animation>
            {showBibtex && typeof document !== 'undefined' && ReactDOM.createPortal(bibtexModal, document.body)}
        </>
    );
}
