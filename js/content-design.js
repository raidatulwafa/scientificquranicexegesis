
/* ======================================
   SCIENTIFIC QURANIC EXEGESIS
   CHAPTER CONTENT DESIGN
====================================== */

:root {
    --content-navy: #101d35;
    --content-gold: #d6b76a;
    --content-teal: #176b67;
}

/* GENERAL CONTENT */

.source-notes .content-section-heading {
    padding: 18px 24px;
    margin: 30px 0 0;
    border-radius: 14px 14px 0 0;
    font-size: 21px;
    font-weight: 700;
    line-height: 1.6;
}

.source-notes .content-section-body {
    padding: 16px 24px;
    margin: 0;
    line-height: 1.9;
    overflow-wrap: break-word;
    box-sizing: border-box;
}

.source-notes .content-section-end {
    border-radius: 0 0 14px 14px;
    margin-bottom: 30px;
    padding-bottom: 24px;
}

.source-notes ul.content-section-body,
.source-notes ol.content-section-body {
    padding-inline-start: 45px;
}

/* ======================================
   QURANIC VERSE
====================================== */

.source-notes .verse-heading {
    background: var(--content-navy);
    color: var(--content-gold);
    text-align: center;
    border-top: 3px solid var(--content-gold);
}

.source-notes .verse-content {
    background: var(--content-navy);
    color: #ffffff;
    font-size: 28px;
    line-height: 2.3;
    text-align: center;
    font-family: 'Amiri', 'Noto Naskh Arabic',
                 'Traditional Arabic', serif;
}

.source-notes .verse-content span,
.source-notes .verse-content strong {
    color: inherit;
}

/* ======================================
   TRANSLATION BOX
====================================== */

.source-notes .translation-heading {
    background: #f5edda;
    color: #80601f;
    border-inline-start: 5px solid #d6b76a;
}

.source-notes .translation-content {
    background: #fcf9f1;
    color: #514631;
    border-inline-start: 5px solid #d6b76a;
    font-size: 16px;
}

/* ======================================
   SCIENTIFIC EXPLANATION
====================================== */

.source-notes .science-heading {
    background: #176b67;
    color: #ffffff;
}

.source-notes .science-content {
    background: #edf7f5;
    color: #234a46;
    border-inline-start: 4px solid #176b67;
    font-size: 16px;
}

/* ======================================
   KEY TAKEAWAYS & CONCLUSION
====================================== */

.source-notes .takeaways-heading {
    background: #e7eef8;
    color: #101d35;
    border-top: 3px solid #d6b76a;
}

.source-notes .takeaways-content {
    background: #f4f7fc;
    color: #24354e;
    font-size: 16px;
}

/* ======================================
   REFERENCES
====================================== */

.source-notes .references-heading {
    background: #e2e8f0;
    color: #334155;
}

.source-notes .references-content {
    background: #f8fafc;
    color: #475569;
    font-size: 14px;
}

.source-notes .references-content a {
    color: #176b67;
    text-decoration: underline;
    overflow-wrap: anywhere;
}

/* ======================================
   TABLES
====================================== */

.source-notes table {
    width: 100%;
    border-collapse: collapse;
    margin: 20px 0;
    font-size: 15px;
}

.source-notes table th {
    background: var(--content-navy);
    color: #ffffff;
    padding: 14px;
    border: 1px solid #dce3ec;
}

.source-notes table td {
    padding: 12px 14px;
    border: 1px solid #dce3ec;
}

.source-notes table tr:nth-child(even) {
    background: #f1f7f6;
}

/* ======================================
   ARABIC LANGUAGE
====================================== */

[dir="rtl"] .source-notes
.content-section-body:not(.verse-content) {
    text-align: right;
}

[dir="rtl"] .source-notes
.content-section-heading:not(.verse-heading) {
    text-align: right;
}

/* ======================================
   MOBILE RESPONSIVE
====================================== */

@media (max-width: 768px) {

    .source-notes .content-section-heading {
        font-size: 18px;
        padding: 14px 16px;
    }

    .source-notes .content-section-body {
        padding: 14px 16px;
        font-size: 15px;
    }

    .source-notes .verse-content {
        font-size: 24px;
        line-height: 2.2;
    }

    .source-notes ul.content-section-body,
    .source-notes ol.content-section-body {
        padding-inline-start: 32px;
    }

    .source-notes table {
        display: block;
        overflow-x: auto;
        font-size: 13px;
    }
}
