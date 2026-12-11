import { useEffect, useId, useMemo, useState } from 'react';
import type { ChangeEvent } from 'react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';

export interface MarkdownPreviewerProps {
    /** Heading shown in the component toolbar */
    title?: string;
    /** Default markdown text for uncontrolled usage */
    initialValue?: string;
    /** Controlled markdown value (optional) */
    value?: string;
    /** Callback fired whenever the markdown text changes */
    onChange?: (nextValue: string) => void;
    /** Shows a loading indicator in the preview pane */
    isLoading?: boolean;
    /** Displays an error message instead of the preview */
    error?: string | null;
    /** Placeholder text inside the editor */
    placeholder?: string;
    /** Message displayed when the editor is empty */
    emptyMessage?: string;
    /** Prevents editing when set to true */
    readOnly?: boolean;
}

const MAX_LENGTH = 50000;

export function MarkdownPreviewer({
    title = 'Markdown Previewer',
    initialValue = '',
    value,
    onChange,
    isLoading = false,
    error = null,
    placeholder = 'Write Markdown here... (e.g. # Heading, **bold**, - list)',
    emptyMessage = 'Nothing to preview yet. Start typing Markdown on the left.',
    readOnly = false,
}: MarkdownPreviewerProps) {
    const isControlled = value !== undefined;
    const [internalValue, setInternalValue] = useState<string>(initialValue);
    const [copied, setCopied] = useState<boolean>(false);

    const baseId = useId();
    const editorId = `${baseId}-editor`;
    const previewId = `${baseId}-preview`;

    useEffect(() => {
        if (!isControlled) {
            setInternalValue(initialValue);
        }
    }, [initialValue, isControlled]);

    const currentText = isControlled ? value : internalValue;

    const handleTextChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
        const nextValue = event.target.value;
        if (!isControlled) {
            setInternalValue(nextValue);
        }
        onChange?.(nextValue);
    };

    const handleClear = () => {
        if (!isControlled) {
            setInternalValue('');
        }
        onChange?.('');
    };

    const handleCopy = async () => {
        if (!currentText) return;
        try {
            await navigator.clipboard.writeText(currentText);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        } catch {
            setCopied(false);
        }
    };

    const { sanitizedHtml, parseError } = useMemo(() => {
        if (typeof currentText !== 'string') {
            return {
                sanitizedHtml: '',
                parseError: 'Invalid input received: Markdown content must be text.',
            };
        }

        if (currentText.length > MAX_LENGTH) {
            return {
                sanitizedHtml: '',
                parseError: `Input exceeds the maximum allowed length of ${MAX_LENGTH.toLocaleString()} characters.`,
            };
        }

        if (!currentText.trim()) {
            return { sanitizedHtml: '', parseError: null };
        }

        try {
            const rawHtml = marked.parse(currentText, {
                async: false,
                gfm: true,
                breaks: true,
            }) as string;

            const cleanHtml = DOMPurify.sanitize(rawHtml);
            return { sanitizedHtml: cleanHtml, parseError: null };
        } catch {
            return {
                sanitizedHtml: '',
                parseError: 'Unable to parse the provided Markdown input.',
            };
        }
    }, [currentText]);

    const activeError = error || parseError;
    const isEmpty = typeof currentText === 'string' && currentText.trim().length === 0;
    const wordCount =
        typeof currentText === 'string' && currentText.trim()
            ? currentText.trim().split(/\s+/).length
            : 0;

    return (
        <section className="mp-card" aria-label={title}>
            <div className="mp-toolbar">
                <div className="mp-toolbar-left">
                    <h2 className="mp-title">{title}</h2>
                    <span className="mp-badge">Sanitized Live Preview</span>
                </div>

                <div className="mp-toolbar-right">
                    <span className="mp-stats" aria-live="polite">
                        {wordCount} {wordCount === 1 ? 'word' : 'words'}
                    </span>
                    <button
                        type="button"
                        className="mp-btn"
                        onClick={handleCopy}
                        disabled={isEmpty || isLoading}
                        aria-label={`Copy markdown from ${title}`}
                    >
                        {copied ? 'Copied!' : 'Copy'}
                    </button>
                    {!readOnly && (
                        <button
                            type="button"
                            className="mp-btn mp-btn-secondary"
                            onClick={handleClear}
                            disabled={isEmpty || isLoading}
                            aria-label={`Clear markdown in ${title}`}
                        >
                            Clear
                        </button>
                    )}
                </div>
            </div>

            <div className="mp-grid">
                <div className="mp-pane">
                    <label htmlFor={editorId} className="mp-pane-label">
                        Markdown Input
                    </label>
                    <textarea
                        id={editorId}
                        className="mp-textarea"
                        value={typeof currentText === 'string' ? currentText : ''}
                        onChange={handleTextChange}
                        placeholder={placeholder}
                        disabled={isLoading}
                        readOnly={readOnly}
                        aria-label={`${title} markdown input`}
                        spellCheck={false}
                    />
                </div>

                <div className="mp-pane">
                    <div className="mp-pane-label" id={previewId}>
                        Formatted Preview
                    </div>

                    <div
                        className="mp-preview-box"
                        role="region"
                        aria-labelledby={previewId}
                        aria-live="polite"
                        tabIndex={0}
                    >
                        {isLoading ? (
                            <div className="mp-state" role="status">
                                <span className="mp-spinner" aria-hidden="true" />
                                <p>Loading markdown preview...</p>
                            </div>
                        ) : activeError ? (
                            <div className="mp-state mp-state-error" role="alert">
                                <strong>Preview Error</strong>
                                <p>{activeError}</p>
                            </div>
                        ) : isEmpty ? (
                            <div className="mp-state mp-state-empty">
                                <p>{emptyMessage}</p>
                            </div>
                        ) : (
                            <div
                                className="mp-preview-content"
                                dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
                            />
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}