# The Pruzhany data dictionary

This is the guide to the data behind the Pruzhany newspaper: its pages and pieces, the people and events it names, and the evidence for what we say about them.

LinkML defines the kinds and fields below and generates the Python models. The website’s Zod validators and the retained Python checks still enforce the rules about evidence, dates, relationships and publication. Passing a schema checks the form of a record, not whether a reading or historical claim is correct. Identity, trust, rights and release readiness have their own requirements in the record catalog.

The four issue documents, the editions catalog and the shared record each have a generated JSON Schema. The shared record is checked after its 256 storage shards have been joined. Stored identifiers and file shapes are unchanged.

“Required” in the tables means required by LinkML. Some runtime validators require a key while accepting null; those differences are listed under “Validator responsibilities”. An optional LinkML field generally also accepts null. Value ranges named in the tables are defined in “Types and vocabularies”. Mappings describe alignment with the pinned EHRI and RiC-O terms; they do not claim EHRI acceptance.

Definition fingerprint: `d7d6357e44e3aca6a4cd7fb7527fc8d742284e20300d651fc5af2a647b475464`.

## What the Pruzhany issue documents share

### Attribution

Who made or allowed something, on what day, with an optional note.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `by` | Who made it or allowed it: a person, a session or a program. | NonBlankText | Yes | No direct mapping recorded |
| `note` | A note on how or why. | string | No | No direct mapping recorded |
| `on` | The day it was made or allowed. | IsoDay | Yes | No direct mapping recorded |

Source: `linkml/schema/site_common.yaml`.

### Authorship

Who wrote a supplied title, a translation or a check of one, a person or a model, and on which day.

Meaning: pc:site_authorship (exact mappings).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `by` | Who made it or allowed it: a person, a session or a program. | NonBlankText | Yes | No direct mapping recorded |
| `kind` | Whether a person or a model wrote it. | AuthorshipKind | Yes | No direct mapping recorded |
| `note` | A note on how or why. | string | No | No direct mapping recorded |
| `on` | The day it was made or allowed. | IsoDay | Yes | No direct mapping recorded |

Source: `linkml/schema/site_common.yaml`.

### CitedTextBasis

The exact source words of a citation or source title. The containing citation's locator or source description locates them; printed addresses are optional, and when supplied remain nonempty real image-and-box witnesses.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `addresses` | Where that text is printed, one address a line or patch. | list of PrintedAddress; minimum items: 1 | No | No direct mapping recorded |
| `source_text` | The text used, exactly, never normalised or replaced by a later reading. | string | Yes | No direct mapping recorded |

Source: `linkml/schema/site_common.yaml`.

### CitedTranslation

English of a citation's quote or a source title, located by its containing record. Reuses Translation's English, attribution and check contract without requiring an image and box for a book page or archive record.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `attribution` | Who translated it, and on which day. | Authorship | Yes | No direct mapping recorded |
| `based_on` | The exact quote or title translated; source_text equals that original field, including whitespace and punctuation. | CitedTextBasis | Yes | No direct mapping recorded |
| `checked_against` | A later check of this translation against the reading, where one was made. | TranslationCheck | No | pc:site_checked_against_text (exact mappings) |
| `language` | The translation's language, always English (en). | string; fixed value: en | Yes | No direct mapping recorded |
| `text` | The English text. | NonBlankText | Yes | No direct mapping recorded |

Source: `linkml/schema/site_common.yaml`.

### ContentItemBlockRef

The regions of one page that a content item or a section heading covers, in reading order.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `block_ids` | The regions on that page, by their ids in the pages document, in reading order. | list of NonBlankText; minimum items: 1 | Yes | No direct mapping recorded |
| `page_id` | The page, by its id in the pages document. | NonBlankText | Yes | No direct mapping recorded |

Source: `linkml/schema/site_common.yaml`.

### CrossReference

A link from one content item to another in the same issue, with how sure it is and why.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `confidence` | How sure the link is, from 0 to 1. | float | Yes | No direct mapping recorded |
| `evidence` | What shows the link, in words. | string | Yes | No direct mapping recorded |
| `relationship` | What kind of link it is, in words. | string | Yes | No direct mapping recorded |
| `target_id` | The id of the content item linked to. | string | Yes | No direct mapping recorded |

Source: `linkml/schema/site_common.yaml`.

### EnglishCheck

A later, separate check of one English field against one exact reading of the printed text, bound to both and to the judgement kept by their digests.

Meaning: rico:Activity (class uri).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `attribution` | Who checked it, and on which day. | Authorship | Yes | No direct mapping recorded |
| `english_sha256` | The SHA-256 digest of the checked English field's exact UTF-8 bytes. | Sha256Hex | Yes | pc:site_english_sha256 (slot uri) |
| `judgement_id` | The kept judgement, by an id without spaces followed by the field it judged, :title or :text. | string; pattern: ^[^\s\u0085\uFEFF]+:(title\|text)$(?![\s\S]) | Yes | No direct mapping recorded |
| `judgement_sha256` | The SHA-256 digest of the kept judgement file's exact bytes. | Sha256Hex | Yes | pc:site_judgement_sha256 (slot uri) |
| `reading_id` | The reading of the printed text that the English was checked against. | NonBlankText | Yes | No direct mapping recorded |
| `reading_sha256` | The SHA-256 digest of that reading's exact UTF-8 bytes. | Sha256Hex | Yes | pc:site_reading_sha256 (slot uri) |

Source: `linkml/schema/site_common.yaml`.

### PrintedAddress

Where some printed words stand: the page picture, a box on it in the picture's own pixels, and the words read in that box.

Meaning: pc:site_printed_address (exact mappings).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `bbox` | The box on the picture: left, top, width and height, in the picture's pixels. | list of NonNegativeNumber; minimum items: 4; maximum items: 4 | Yes | No direct mapping recorded |
| `image_uri` | The page picture the box is on, by its name or address. | NonBlankText | Yes | No direct mapping recorded |
| `text` | The words read in the box, exactly as read; empty for a patch with no readable line. | string | Yes | No direct mapping recorded |

Source: `linkml/schema/site_common.yaml`.

### PrintedTitle

A title as printed in the paper: its words and where each line of them stands.

Meaning: rico:Title (class uri).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `addresses` | Where each line of the title is printed, in order. | list of PrintedAddress; minimum items: 1 | Yes | No direct mapping recorded |
| `text` | The printed words, its lines joined by line breaks. | NonBlankText | Yes | rico:textualValue (slot uri) |

Source: `linkml/schema/site_common.yaml`.

### SuppliedTitle

A title supplied in English for a content item or section, with what it was made from, who made it and, where one was made, its later check.

Meaning: rico:Title (class uri).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `attribution` | Who wrote the title, and on which day. | Authorship | Yes | No direct mapping recorded |
| `based_on` | The exact printed text the title was made from, and where it is printed. | TextBasis | Yes | No direct mapping recorded |
| `checked_against` | A later check of this title against the reading, where one was made. | TitleCheck | No | pc:site_checked_against_text (exact mappings) |
| `language` | The title's language, always English (en). | string; fixed value: en | Yes | No direct mapping recorded |
| `text` | The English title. | NonBlankText | Yes | rico:textualValue (slot uri) |

Source: `linkml/schema/site_common.yaml`.

### TextBasis

The exact text a translation or supplied title was made from, and where it is printed, kept even after the text is read again.

Meaning: pc:site_text_basis (exact mappings).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `addresses` | Where that text is printed, one address a line or patch. | list of PrintedAddress; minimum items: 1 | Yes | No direct mapping recorded |
| `source_text` | The text used, exactly, never normalised or replaced by a later reading. | string | Yes | No direct mapping recorded |

Source: `linkml/schema/site_common.yaml`.

### TitleCheck

A check of a supplied title's English.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `attribution` | Who checked it, and on which day. | Authorship | Yes | No direct mapping recorded |
| `english_sha256` | The SHA-256 digest of the checked English field's exact UTF-8 bytes. | Sha256Hex | Yes | pc:site_english_sha256 (slot uri) |
| `judgement_id` | The kept judgement, by an id without spaces followed by the field it judged, :title or :text. | string; pattern: ^[^\s\u0085\uFEFF]+:title$(?![\s\S]) | Yes | No direct mapping recorded |
| `judgement_sha256` | The SHA-256 digest of the kept judgement file's exact bytes. | Sha256Hex | Yes | pc:site_judgement_sha256 (slot uri) |
| `reading_id` | The reading of the printed text that the English was checked against. | NonBlankText | Yes | No direct mapping recorded |
| `reading_sha256` | The SHA-256 digest of that reading's exact UTF-8 bytes. | Sha256Hex | Yes | pc:site_reading_sha256 (slot uri) |

Source: `linkml/schema/site_common.yaml`.

### Translation

An English translation of exact source words, with the exact text it was made from, who made it and, where one was made, its later check.

Meaning: pc:site_translation (exact mappings).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `attribution` | Who translated it, and on which day. | Authorship | Yes | No direct mapping recorded |
| `based_on` | The exact printed text translated, and where it is printed. | TextBasis | Yes | No direct mapping recorded |
| `checked_against` | A later check of this translation against the reading, where one was made. | TranslationCheck | No | pc:site_checked_against_text (exact mappings) |
| `language` | The translation's language, always English (en). | string; fixed value: en | Yes | No direct mapping recorded |
| `text` | The English text. | NonBlankText | Yes | No direct mapping recorded |

Source: `linkml/schema/site_common.yaml`.

### TranslationCheck

A check of a translation's English.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `attribution` | Who checked it, and on which day. | Authorship | Yes | No direct mapping recorded |
| `english_sha256` | The SHA-256 digest of the checked English field's exact UTF-8 bytes. | Sha256Hex | Yes | pc:site_english_sha256 (slot uri) |
| `judgement_id` | The kept judgement, by an id without spaces followed by the field it judged, :title or :text. | string; pattern: ^[^\s\u0085\uFEFF]+:text$(?![\s\S]) | Yes | No direct mapping recorded |
| `judgement_sha256` | The SHA-256 digest of the kept judgement file's exact bytes. | Sha256Hex | Yes | pc:site_judgement_sha256 (slot uri) |
| `reading_id` | The reading of the printed text that the English was checked against. | NonBlankText | Yes | No direct mapping recorded |
| `reading_sha256` | The SHA-256 digest of that reading's exact UTF-8 bytes. | Sha256Hex | Yes | pc:site_reading_sha256 (slot uri) |

Source: `linkml/schema/site_common.yaml`.

## Where the page pictures come from

### PictureSource

The credit for pictures made from a holding: its holder's name, a separate access service or collection, the shelf mark and a link. Shared by a newspaper's default credit and a page whose picture comes from elsewhere.

Meaning: pc:PictureSource (class uri).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `holder` | The name of the institution holding the pages the pictures were made from. | NonBlankText | Yes | pc:picture_holder_name (slot uri); rico:hasOrHadHolder (close mappings) |
| `holder_url` | The web address of the institution named in holder: its page for the holding where the source register has one, otherwise its home page. | uri | No | pc:picture_holder_url (slot uri); rdfs:seeAlso (close mappings) |
| `rights` | The rights statement for the pictures, as text. | NonBlankText | No | rico:conditionsOfUse (slot uri) |
| `rights_url` | The address where the rights statement was read. | uri | No | pc:picture_rights_url (slot uri) |
| `route` | The name of the service or collection readers reach the pages through, when it differs from the holder itself. | NonBlankText | No | pc:picture_access_route (slot uri) |
| `shelf_mark` | The holder's shelf mark or call number for the pages. | NonBlankText | No | rico:identifier (slot uri) |
| `url` | The pages' descriptive page at the holder or access route. | uri | No | pc:holding_object_url (slot uri); rdfs:seeAlso (close mappings) |

Source: `linkml/schema/picture_source.yaml`.

## The pages document of a Pruzhany issue

### Block

One region of print on a page, its box and the words read in it, belonging to one content item, or to no item when it is a section heading.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `bbox` | The region's box on the page picture: left, top, width and height, in the picture's pixels. | list of NonNegativeInteger; minimum items: 4; maximum items: 4 | Yes | No direct mapping recorded |
| `confidence` | How sure the reading is, from 0 to 1, where it was recorded. | float | No | No direct mapping recorded |
| `id` | The region's id, such as blk-2001-02-03-p4-r001 or blk-abcd-2001-02-03-p4-r001. | string; pattern: ^blk-(?:[a-z]+-)?\d{4}-\d{2}-\d{2}-p\d+-r\d{3}$(?![\s\S]) | Yes | No direct mapping recorded |
| `image_crop` | A picture of the region alone, by its path, where one was made. | string | No | No direct mapping recorded |
| `transcription` | The words read in the region, its lines separated by line breaks. | string | Yes | No direct mapping recorded |
| `unit_id` | The content item the region belongs to, by its id; null for a region that is a section's heading. | string | No | No direct mapping recorded |

Source: `linkml/schema/pages.yaml`.

### Page

One printed page of the issue: its picture, its size and its regions of print.

Meaning: schema:CreativeWork (close mappings).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `blocks` | The regions of print on the page. | list of Block | Yes | No direct mapping recorded |
| `dimensions` | The picture's width and height, in its pixels. | list of integer; minimum items: 2; maximum items: 2 | Yes | No direct mapping recorded |
| `id` | The page's id, such as page-1938-12-16-4. | string; pattern: ^page-(?:[a-z]+-)?\d{4}-\d{2}-\d{2}-\d+$(?![\s\S]) | Yes | No direct mapping recorded |
| `image_service` | The base URI of the holder's IIIF Image API 3 service for this page's picture, without /info.json or a trailing slash. It is the holder's service, never ours; image_uri remains the picture shown on the page. A manifest may attach this service to that image so viewers can request further sizes and regions. | uri | No | pc:image_service (slot uri) |
| `image_uri` | The page's picture, by its name or address. | string | Yes | No direct mapping recorded |
| `issue_date` | The date of the issue the page belongs to, written YYYY-MM-DD. | string | Yes | No direct mapping recorded |
| `newspaper` | The paper this page belongs to, by its id in the source register. | NonBlankText | Yes | pc:site_newspaper (slot uri) |
| `page_number` | The page's number within the issue, from 1. | integer | Yes | No direct mapping recorded |
| `picture_source` | The picture's credit when it differs from the paper's catalog entry. Absence means to use that entry; a present credit supplies its own holder and any route, shelf mark, link and rights, rather than merging individual fields. | PictureSource | No | pc:page_picture_source (slot uri) |

Source: `linkml/schema/pages.yaml`.

### PagesData

One issue's pages document: the issue's date and its pages in order.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `edition_date` | The issue's date, written YYYY-MM-DD. | string | Yes | No direct mapping recorded |
| `pages` | The issue's pages. | list of Page | Yes | No direct mapping recorded |

Source: `linkml/schema/pages.yaml`.

## The content items document of a Pruzhany issue

### ContentItem

One article, notice, greeting or advertisement of the issue: its kind, its titles, its text and English, the regions it is printed in and what it names.

Meaning: ehri:RecordResource (class uri).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `block_breaks` | Where each region's text begins in the full text, counted in Unicode code points. | list of NonNegativeInteger | Yes | pc:site_site_copy (related mappings) |
| `cross_references` | Links from this content item to others in the issue. | list of CrossReference | Yes | No direct mapping recorded |
| `event_id` | The life event the content item prints, by the event's id, where it prints one. | NonBlankText | No | No direct mapping recorded |
| `full_text` | The content item's printed text, a copy made for the site from the lines of its regions. | string | Yes | pc:site_site_copy (related mappings) |
| `id` | The content item's id within the issue. | NonBlankText; pattern: ^cu-(?:[a-z]+-)?\d{4}-\d{2}-\d{2}-i\d{4}$(?![\s\S]) | Yes | No direct mapping recorded |
| `language` | The language most of the item is printed in, as the reading step judged it, as a two- or three-letter ISO 639 code (Impresso's lg). | LanguageTag; pattern: ^[a-z]{2,3}$(?![\s\S]) | No | rico:hasOrHadLanguage (slot uri) |
| `location_ids` | The places the content item names, by their ids in the shared record. | list of NonBlankText | Yes | No direct mapping recorded |
| `newspaper` | The paper this content item belongs to, by its id in the source register. | NonBlankText | Yes | pc:site_newspaper (slot uri) |
| `organization_ids` | The organisations the content item names, by their ids in the shared record. | list of NonBlankText | Yes | No direct mapping recorded |
| `page_blocks` | The regions the content item is printed in, page by page, in reading order. | list of ContentItemBlockRef; minimum items: 1 | Yes | pc:site_site_copy (related mappings) |
| `printed_title` | The title as printed above the content item, where it has one. | PrintedTitle | No | rico:hasOrHadTitle (slot uri) |
| `reading_status` | How far the text and the English have been checked; left out or null where it is not recorded. | ReadingStatus | No | pc:site_reading_status (exact mappings) |
| `section_id` | The printed section the content item stands under, by the section's id, where it stands under one. | NonBlankText | No | No direct mapping recorded |
| `subject_ids` | What the content item is about, as subjects of the site-content vocabulary. | list of Subjects | Yes | rico:hasOrHadSubject (slot uri) |
| `subtype` | The narrower form the content item takes within its kind, such as a wedding greeting within advertisements, where one is known. | ContentItemSubtypes | No | rico:hasDocumentaryFormType (slot uri) |
| `summary` | A short English summary of the content item, written from its English translation, where one has been written and upheld. | Summary | No | rico:scopeAndContent (slot uri) |
| `supplied_title` | A title in English supplied for the content item. | SuppliedTitle | Yes | rico:hasOrHadTitle (slot uri) |
| `translation` | The content item's text in English, where it has been translated. | Translation | No | No direct mapping recorded |
| `type` | The content item's kind, one of Impresso's content item types. | ImpressoTypes | Yes | No direct mapping recorded |

Source: `linkml/schema/content_items.yaml`.

### ContentItemsData

One issue's content items document: the issue's date, the vocabulary version its values are from, its content items and its printed sections.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `content_items` | The issue's content items. | list of ContentItem | Yes | No direct mapping recorded |
| `issue_date` | The issue's date, written YYYY-MM-DD. | IsoDay | Yes | No direct mapping recorded |
| `sections` | The issue's printed sections. | list of PrintedSection | Yes | No direct mapping recorded |
| `vocabulary_version` | The version of the site-content vocabulary whose values the document uses: one of the versions the current vocabulary accepts as compatible. | string; pattern: ^(0\.1\.0\|1\.0\.0\|1\.1\.0\|1\.2\.0\|1\.3\.0\|1\.4\.0)$(?![\s\S]) | Yes | No direct mapping recorded |

Source: `linkml/schema/content_items.yaml`.

### PrintedSection

A printed heading and the content items that stand beneath it, such as the title "What is heard in town?" over the town's news.

Meaning: ehri:RecordSet (class uri).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `content_item_ids` | The content items beneath the heading, by their ids. | list of NonBlankText; minimum items: 1 | Yes | rico:includesOrIncluded (slot uri) |
| `heading_blocks` | The regions the heading is printed in, page by page. When heading_item_id is set, these equal that item's page_blocks and belong to that item alone; otherwise the section owns them and their unit_id is null. | list of ContentItemBlockRef; minimum items: 1 | Yes | No direct mapping recorded |
| `heading_item_id` | The content item that supplies this section's heading, when the heading is an item of its own. It must exist in the same issue, with page_blocks and printed_title equal to this section's heading_blocks and printed_title. No other section may name the same heading item. It is not a member of this section's content_item_ids; the items beneath it retain their section_id. | string | No | No direct mapping recorded |
| `id` | The section's id within the issue. | NonBlankText | Yes | No direct mapping recorded |
| `printed_title` | The heading as printed. | PrintedTitle | Yes | rico:hasOrHadTitle (slot uri) |
| `supplied_title` | A title in English supplied for the heading, where one was made. | SuppliedTitle | No | rico:hasOrHadTitle (slot uri) |

Source: `linkml/schema/content_items.yaml`.

### ReadingStatus

How far a content item's text and its English have been checked, each recorded on its own; null for either means it is not recorded, not that it was reviewed.

Meaning: pc:site_reading_status (exact mappings).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `english` | How far the English has been checked; null where not recorded. | ReadingStatusValue | No | No direct mapping recorded |
| `text` | How far the printed text has been checked; null where not recorded. | ReadingStatusValue | No | No direct mapping recorded |

Source: `linkml/schema/content_items.yaml`.

### Summary

A short summary in English of a content item, written from its English translation, with the digest of the exact English it was written from and who wrote it.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `attribution` | The model that wrote the summary, how hard it was told to think, on which day, and whether a person has checked it. | SummaryAuthorship | Yes | No direct mapping recorded |
| `based_on` | The exact English the summary was written from, by its digest. | SummaryBasis | Yes | No direct mapping recorded |
| `language` | The summary's language, always English (en). | string; fixed value: en | Yes | No direct mapping recorded |
| `text` | The summary's English. | NonBlankText | Yes | No direct mapping recorded |

Source: `linkml/schema/content_items.yaml`.

### SummaryAuthorship

Who wrote a summary, always a model, on which day, how hard it was told to think, and whether a person has checked the summary against the English.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `by` | Who made it or allowed it: a person, a session or a program. | NonBlankText | Yes | No direct mapping recorded |
| `checked_by_person` | Whether a person has checked the summary against the English; false until one has. | boolean | Yes | No direct mapping recorded |
| `effort` | How hard the model was told to think, in its service's own word, such as low. | NonBlankText | Yes | No direct mapping recorded |
| `kind` | Always a model (model). | AuthorshipKind; one of: ['model'] | Yes | No direct mapping recorded |
| `note` | A note on how or why. | string | No | No direct mapping recorded |
| `on` | The day it was made or allowed. | IsoDay | Yes | No direct mapping recorded |

Source: `linkml/schema/content_items.yaml`.

### SummaryBasis

The exact English a summary was written from, by its digest, so that a summary of an English since changed can be told apart from a current one.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `english_sha256` | The SHA-256 digest of the exact UTF-8 bytes of the content item's translation text that the summary was written from. | Sha256Hex | Yes | pc:site_english_sha256 (slot uri) |

Source: `linkml/schema/content_items.yaml`.

## The mentions document of a Pruzhany issue

### IssueMention

A person of the shared record named in a content item, pinned to the printed words of the name or to whole regions, with the person's roles there. A mention alone does not say the content item is about the person.

Meaning: pc:site_mention (exact mappings).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `address_grain` | Whether the mention is pinned to the name's words or only to whole regions. | AddressGrain | Yes | pc:site_mention_address_grain (slot uri) |
| `addresses` | Where the name stands: the words of the name, or the whole regions it is in. | list of PrintedAddress; minimum items: 1 | Yes | No direct mapping recorded |
| `content_item_id` | The content item the name stands in, by its id in the content items document. | NonBlankText | Yes | No direct mapping recorded |
| `function` | The person's occupation or part in the content item, in a few words, such as bride, mourner or well-wisher. | string | No | No direct mapping recorded |
| `id` | The mention's id within the issue. | NonBlankText | Yes | No direct mapping recorded |
| `person_id` | The person named, by their id in the shared record. | NonBlankText | Yes | No direct mapping recorded |
| `printed_name` | The name as printed, found at the mention's addresses; null when the mention is pinned only to whole regions. | NonBlankText | No | No direct mapping recorded |
| `roles` | The person's roles in the content item, such as the deceased or a mourner. | list of MentionRoles; minimum items: 1 | Yes | No direct mapping recorded |
| `title` | An honorific printed with the name, such as Rabbi or Dr., where one is kept. | string | No | No direct mapping recorded |
| `wkd_id` | The person's Wikidata id, where one is known. | string | No | No direct mapping recorded |

Source: `linkml/schema/mentions.yaml`.

### IssueMentionsData

One issue's mentions document: the issue's date and its mentions.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `issue_date` | The issue's date, written YYYY-MM-DD. | IsoDay | Yes | No direct mapping recorded |
| `mentions` | The issue's mentions. | list of IssueMention | Yes | No direct mapping recorded |

Source: `linkml/schema/mentions.yaml`.

## The life events document of a Pruzhany issue

### ContentItemRef

A content item that prints a life event, and the part it plays: the announcement itself, a greeting, a condolence, a mention or an advertisement.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `content_item_id` | The content item, by its id in the content items document. | NonBlankText | Yes | No direct mapping recorded |
| `role` | The part the content item plays for the event, not any person's role. | ContentUnitRoles | Yes | No direct mapping recorded |

Source: `linkml/schema/life_events.yaml`.

### IssueLifeEvent

A life event of the shared record as this issue prints it: the content items that print it, each with its part.

Meaning: rico:Event (class uri).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `content_items` | The content items of the issue that print the event. | list of ContentItemRef; minimum items: 1 | Yes | No direct mapping recorded |
| `id` | The life event, by its id in the shared record. | NonBlankText | Yes | No direct mapping recorded |

Source: `linkml/schema/life_events.yaml`.

### IssueLifeEventsData

One issue's life events document: the issue's date and the life events it prints.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `issue_date` | The issue's date, written YYYY-MM-DD. | IsoDay | Yes | No direct mapping recorded |
| `life_events` | The life events the issue prints. | list of IssueLifeEvent | Yes | No direct mapping recorded |

Source: `linkml/schema/life_events.yaml`.

## The catalog of Pruzhany editions

### Edition

One edition of the paper: its date in the common calendar and in the Hebrew one, and the holiday it falls on, if any.

Meaning: schema:PublicationIssue (close mappings).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `date` | The edition's date, written YYYY-MM-DD. | IsoDay | Yes | No direct mapping recorded |
| `hebrewDate` | The edition's date in the Hebrew calendar, written in Hebrew letters. | string | Yes | No direct mapping recorded |
| `hebrewMonth` | The Hebrew month, by its number from 1 to 13, counted from Nisan. | integer; minimum: 1; maximum: 13 | Yes | No direct mapping recorded |
| `hebrewYear` | The Hebrew year, such as 5699. | integer; minimum: -9007199254740991; maximum: 9007199254740991 | Yes | No direct mapping recorded |
| `holiday` | The holiday the edition falls on or near, where there is one. | string | No | No direct mapping recorded |
| `key` | The edition's key: its date alone for the first paper, or the paper's code and a hyphen before that date for any other paper. Its date must equal date; the source register supplies the paper's code. | string; pattern: ^(?:[a-z]+-)?\d{4}-\d{2}-\d{2}$(?![\s\S]) | Yes | No direct mapping recorded |
| `newspaper` | The paper this edition belongs to, by its id in the source register. | NonBlankText | Yes | pc:site_newspaper (slot uri) |
| `object_url` | The holder's descriptive page for this one issue. | uri | No | pc:holding_object_url (slot uri); rdfs:seeAlso (close mappings) |

Source: `linkml/schema/editions.yaml`.

### EditionsCatalog

The catalog of editions: every edition, the holidays and historical events beside them, and the dates available on the site.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `availableDates` | The dates of the editions whose pages are on the site. | list of IsoDay | Yes | No direct mapping recorded |
| `availableKeys` | The keys of the editions whose pages are on the site, each an Edition key: the date alone for the first paper, or the paper's code and a hyphen before it for any other. Optional for now, because a site on an older schema pin refuses unknown fields and the catalogs written so far lack it: this schema comes first, then the site's pin, then the writer writes it, and later it becomes required. When present, no key appears twice and every key names an edition in editions. The writer publishes another paper's editions without reference to availableDates, which holds the first paper's dates, so the runtime twins check only that the date-only keys equal availableDates as a set. LinkML's generated JSON Schema cannot compare values within or across these lists. | list of string; pattern: ^(?:[a-z]+-)?\d{4}-\d{2}-\d{2}$(?![\s\S]) | No | No direct mapping recorded |
| `editions` | Every edition of the paper, with its Hebrew date. | list of Edition | Yes | No direct mapping recorded |
| `historicalEvents` | Events in the world outside the town that the calendar marks. | list of HistoricalEvent | Yes | No direct mapping recorded |
| `holidays` | The Jewish holidays of the paper's years. | list of Holiday | Yes | No direct mapping recorded |
| `newspapers` | The papers these editions belong to, one entry per source-register id, with their default picture credits. When present, every edition's newspaper must name one of these ids. The runtime twins enforce id uniqueness and membership; LinkML's generated JSON Schema cannot compare values across these lists. | list of Newspaper | No | pc:catalog_newspapers (slot uri) |

Source: `linkml/schema/editions.yaml`.

### HistoricalEvent

An event in the world outside the town, such as Kristallnacht, on a day or over a span of days.

Meaning: rico:Event (close mappings).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `date` | The day the event began, written YYYY-MM-DD. | IsoDay | Yes | No direct mapping recorded |
| `description` | What happened, in a sentence or two. | string | Yes | No direct mapping recorded |
| `endDate` | The day the event ended, where it lasted more than a day. | IsoDay | No | No direct mapping recorded |
| `name` | The event's name in English. | string | Yes | No direct mapping recorded |

Source: `linkml/schema/editions.yaml`.

### Holiday

A Jewish holiday on a given day.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `date` | The holiday's day, written YYYY-MM-DD. | IsoDay | Yes | No direct mapping recorded |
| `hebrewName` | The holiday's name in Hebrew letters, where it is given. | string | No | No direct mapping recorded |
| `name` | The holiday's name in Latin letters, such as Purim or Pesach. | string | Yes | No direct mapping recorded |

Source: `linkml/schema/editions.yaml`.

### Newspaper

One newspaper in the source register, with its site title, code and default picture credit. A page may supply a different credit through picture_source.

Meaning: ehri:RecordSet (class uri).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `code` | The paper's lowercase alphabetic code used in site keys and routes. | NonBlankText; pattern: ^[a-z]+$(?![\s\S]) | Yes | pc:newspaper_code (slot uri) |
| `holder` | The name of the institution holding the pages the pictures were made from. | NonBlankText | Yes | pc:picture_holder_name (slot uri); rico:hasOrHadHolder (close mappings) |
| `holder_url` | The web address of the institution named in holder: its page for the holding where the source register has one, otherwise its home page. | uri | No | pc:picture_holder_url (slot uri); rdfs:seeAlso (close mappings) |
| `id` | The paper's source-register id, the same value as Edition.newspaper. | NonBlankText | Yes | pc:site_newspaper (slot uri) |
| `rights` | The rights statement for the pictures, as text. | NonBlankText | No | rico:conditionsOfUse (slot uri) |
| `rights_url` | The address where the rights statement was read. | uri | No | pc:picture_rights_url (slot uri) |
| `route` | The name of the service or collection readers reach the pages through, when it differs from the holder itself. | NonBlankText | No | pc:picture_access_route (slot uri) |
| `shelf_mark` | The holder's shelf mark or call number for the pages. | NonBlankText | No | rico:identifier (slot uri) |
| `title` | The paper's title as the site shows it. | NonBlankText | Yes | rico:title (slot uri) |
| `url` | The pages' descriptive page at the holder or access route. | uri | No | pc:holding_object_url (slot uri); rdfs:seeAlso (close mappings) |

Source: `linkml/schema/editions.yaml`.

## The sourced entities of the Pruzhany record

### Citation

Where in one source a statement's evidence lies: the source, and the record, page, scan, time, piece of the paper, address or pointer within it, with the quoted words.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `accessed` | The day a person read the record. | IsoDay | No | No direct mapping recorded |
| `edition_date` | The day of the paper's issue cited, written YYYY-MM-DD. | string | No | No direct mapping recorded |
| `locator` | An internal pointer into the project's files; never published and never a holder's record number. | NonBlankText | No | pc:site_citation_locator (slot uri) |
| `note` | Our private note on the evidence; never published. | string | No | No direct mapping recorded |
| `page` | The page, folio or entry cited. | string | No | No direct mapping recorded |
| `public_note` | Our reviewed words for the page about this evidence, apart from the record's quote. | NonBlankText | No | pc:site_citation_public_note (slot uri) |
| `quote` | The record's own words, exactly. | string | No | No direct mapping recorded |
| `quote_english` | English of exactly quote, with based_on.source_text equal to that field's exact bytes and attribution naming the kept English or its person or model. | CitedTranslation | No | pc:site_translation (exact mappings) |
| `quote_language` | The quote's language, where it is not the source's (a translation). | LanguageTag | No | rico:hasOrHadLanguage (slot uri) |
| `record_id` | The holder's own number for the record, such as a Yad Vashem record number. | string | No | rico:hasOrHadIdentifier (slot uri) |
| `record_type` | The holder's own type of the record, such as Page of Testimony. | NonBlankText | No | rico:hasDocumentaryFormType (slot uri) |
| `reference_code` | The holder's reference of the document cited, where the source is a set of many. | NonBlankText | No | rico:hasOrHadIdentifier (slot uri) |
| `scan` | The scan or image cited. | string | No | No direct mapping recorded |
| `source_id` | The record the statement rests on (the original where it is known), by its id in the record's sources. | NonBlankText | Yes | rico:isEvidencedBy (slot uri) |
| `time` | The time in a recording. | string | No | No direct mapping recorded |
| `unit_id` | The piece of the paper cited, by its content item id. | string | No | No direct mapping recorded |
| `url` | The record's web address. | HttpsUri | No | No direct mapping recorded |
| `via` | The one source actually read, a copy or a transcription of the original, by its id. | NonBlankText | No | No direct mapping recorded |

Source: `linkml/schema/sourced_entities.yaml`.

### Fact

One source's statement about a person, a family or a relation, kept as that source gives it, with its evidence, its confidence, its standing and who recorded it. What it means depends on its type (see FactTypes).

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `attribution` | Who recorded the statement, and on what day. | Attribution | Yes | No direct mapping recorded |
| `citations` | The evidence: where in which sources the statement is found. | list of Citation; minimum items: 1 | Yes | No direct mapping recorded |
| `date` | When, as the source gives it. | SourcedDate | No | No direct mapping recorded |
| `event_id` | The life event the statement concerns, by its id in the record. | NonBlankText | No | No direct mapping recorded |
| `evidence_confidence` | How sure the evidence makes the statement. | Confidence | Yes | rico:relationCertainty (slot uri) |
| `holocaust_related` | True when the statement concerns the Holocaust. | boolean | No | No direct mapping recorded |
| `id` | The fact's id in the record. | NonBlankText | Yes | No direct mapping recorded |
| `identity_confidence` | How sure it is that the statement is about this person. | Confidence | Yes | No direct mapping recorded |
| `organization_id` | The organisation the statement concerns, by its id in the record. | NonBlankText | No | No direct mapping recorded |
| `place_id` | Where, by the place's id in the record. | NonBlankText | No | No direct mapping recorded |
| `proposed_type` | For a statement of type other: the type proposed for it, awaiting the owner's approval. | NonBlankText | No | No direct mapping recorded |
| `qualifiers` | More about the statement, as named texts. | FactQualifiers | No | No direct mapping recorded |
| `related_name` | For kinship: the relative's name, where the relative has no person of their own. | NonBlankText | No | No direct mapping recorded |
| `related_person_id` | For kinship: the relative, by the person's id in the record. | NonBlankText | No | No direct mapping recorded |
| `relationship_type` | For kinship: how the relative is related, from the subject to the relative. | RelationshipTypes | No | No direct mapping recorded |
| `review` | Whether a person has reviewed the statement. | Review | Yes | pc:site_standing (related mappings) |
| `status` | The statement's standing: proposed, accepted, disputed or rejected. | ClaimStatus | Yes | pc:site_standing (related mappings) |
| `type` | What the statement is about: a birth, a death, a residence, an occupation and so on. | FactTypes | Yes | No direct mapping recorded |
| `value` | The statement's words or value, such as an occupation. | NonBlankText | No | No direct mapping recorded |

Source: `linkml/schema/sourced_entities.yaml`.

### FactQualifiers

More about a fact, as named texts: how many children a notice names, how a statement is supported and the like.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| Arbitrary keys | A dictionary of named text values | string values | No fixed keys | No direct mapping recorded |

Source: `linkml/schema/sourced_entities.yaml`.

### Fate

What became of a person in the Holocaust, as far as the record shows, the facts it rests on and its review.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `before_invasion_death_date` | For a perished person who died before the German invasion of 22 June 1941 that reached Pruzhany, the date of death, as far as it is known. Present only once that date was checked against its sources and judged to stand; the site then says the person died on that date, before the German invasion of June 1941. A death before the invasion may have come under German rule elsewhere, so the phase is named by that date, never by a regime. | IsoYearMonthOrDay | No | No direct mapping recorded |
| `confidence` | How sure the outcome is. | Confidence | Yes | No direct mapping recorded |
| `outcome` | What became of the person: unknown, perished, survived, died before, or not applicable. | FateOutcomes | Yes | No direct mapping recorded |
| `rests_on` | The facts the outcome rests on, by their ids in the record. | list of string | Yes | No direct mapping recorded |
| `review` | Whether a person has reviewed the outcome. | Review | Yes | No direct mapping recorded |
| `summary` | A short summary in words. | string | No | No direct mapping recorded |

Source: `linkml/schema/sourced_entities.yaml`.

### Mention

The older form of a person's mention in a piece of the paper: the person, the piece, the name as printed and the person's role there. The site's current mention is IssueMention.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `function` | A function printed with the name. | string | No | No direct mapping recorded |
| `id` | The mention's id. | NonBlankText | Yes | No direct mapping recorded |
| `person_id` | The person mentioned, by the person's id. | NonBlankText | Yes | No direct mapping recorded |
| `printed_name` | The name as printed. | NonBlankText | Yes | No direct mapping recorded |
| `role` | The person's role in the piece. | MentionRoles | No | No direct mapping recorded |
| `title` | A title printed with the name. | string | No | No direct mapping recorded |
| `unit_id` | The piece of the paper the person is mentioned in, by its id. | NonBlankText | Yes | No direct mapping recorded |
| `wkd_id` | The person's Wikidata id, where one is linked. | string | No | No direct mapping recorded |

Source: `linkml/schema/sourced_entities.yaml`.

### Name

One name of a person, a family, an organisation or a place, of one kind (printed, birth, married, supplied and so on), in one script. A person's, a family's and an organisation's names are agent names and a place's are place names (vocabulary/ site-content.json, bindings agent_name and place_name), so the class itself names no single term.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `attribution` | For a supplied name only: who wrote the description, and on what day. | Attribution | No | No direct mapping recorded |
| `citations` | Where the name is found. | list of Citation | No | No direct mapping recorded |
| `kind` | What kind of name it is: printed, birth, married, supplied and so on. | NameKinds | Yes | No direct mapping recorded |
| `lang` | Its language, as a language tag such as yi or en. | SimpleLanguageTag | No | No direct mapping recorded |
| `script` | The script it is written in, as a four-letter ISO 15924 code such as Hebr or Latn. | ScriptCode | Yes | No direct mapping recorded |
| `value` | The name, as written. | NonBlankText | Yes | No direct mapping recorded |

Source: `linkml/schema/sourced_entities.yaml`.

### Review

Whether a person has reviewed a statement, who and on what day.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `by` | Who reviewed it. | NonBlankText | No | No direct mapping recorded |
| `on` | The day it was reviewed. | IsoDay | No | No direct mapping recorded |
| `state` | Pending, or approved by a reviewer. | ReviewStates | Yes | No direct mapping recorded |

Source: `linkml/schema/sourced_entities.yaml`.

### Source

A record the statements rest on: a book, an archive's database, a family document, the paper itself and the like, registered once and cited by its id.

Meaning: ehri:RecordResource (class uri).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `author` | Who wrote the source: an institution, never a member of its staff. | string | No | rico:hasCreator (slot uri) |
| `dated` | The record's own date, apart from when it was published or consulted. | SourcedDate | No | rico:hasCreationDate (slot uri) |
| `derived_from` | For a copy or a transcription we hold: the original it was made from, and how. | list of SourceDerivation; minimum items: 1 | No | No direct mapping recorded |
| `editor` | Who edited the source. | string | No | No direct mapping recorded |
| `holder_id` | Who holds the source, by its id in the record's holders. | NonBlankText | No | rico:hasOrHadHolder (slot uri) |
| `host` | The web host the source's records are served from, without www: every address cited from it is on that host or a subdomain of it. | HostName | No | pc:site_source_host (slot uri) |
| `id` | The source's id in the record, which citations name. | NonBlankText | Yes | No direct mapping recorded |
| `kind` | What kind of source it is: a book, a memorial book, an archive's database, the paper and so on. | SourceKinds | Yes | No direct mapping recorded |
| `language` | The languages of the record, as BCP 47 tags. | list of LanguageTag; minimum items: 1 | No | rico:hasOrHadLanguage (slot uri) |
| `made_by` | Who made the source, as a category (family, studio, institution, perpetrator, unknown); never its creator. | SourceMadeBy | No | pc:source_made_by (slot uri) |
| `private` | True when the document itself is never shown. | boolean | No | pc:site_source_privacy (related mappings) |
| `published` | When or where the source was published, as written. | string | No | No direct mapping recorded |
| `quote_condition` | The owner's condition on the cleared quotes: shown only where no other record says the same. | SourceQuoteCondition | No | pc:site_source_quote_condition (slot uri) |
| `quotes_cleared` | Who allowed quotes from this private document to be published, and on what day. | Attribution | No | pc:site_source_privacy (related mappings) |
| `reference_code` | The holder's own reference for the record, as the holder writes it. | NonBlankText | No | rico:hasOrHadIdentifier (slot uri) |
| `repository` | The old free-text holder, read for one release; holder_id replaces it. | string | No | No direct mapping recorded |
| `short_name` | A short name the site shows for the source. | NonBlankText | No | pc:site_source_display (slot uri) |
| `subjects` | The persons, places or events the source shows or speaks of, by their ids. | list of NonBlankText; minimum items: 1 | No | rico:hasOrHadSubject (slot uri) |
| `title` | The source's title. | NonBlankText | Yes | No direct mapping recorded |
| `title_english` | English of exactly title, with based_on.source_text equal to that field's exact bytes and attribution naming the kept English or its person or model. | CitedTranslation | No | pc:site_translation (exact mappings) |
| `url_pattern` | How an address of one of the source's records is formed. | string | No | No direct mapping recorded |
| `work_id` | The id of the work in the project's files; never published where it is a file name. | string | No | No direct mapping recorded |

Source: `linkml/schema/sourced_entities.yaml`.

### SourceDerivation

The record a source we hold was made from, and how: a copy or a transcription of it.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `relation` | Whether this source is a copy or a transcription of the original. | SourceDerivationRelation | Yes | No direct mapping recorded |
| `source_id` | The original source, by its id in the record's sources. | NonBlankText | Yes | No direct mapping recorded |

Source: `linkml/schema/sourced_entities.yaml`.

### SourcedDate

A date a source gives: a normalized start (and end, for a range) with how precise it is, or the words as printed with their calendar, or both.

Meaning: rico:Date (class uri).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `end` | The end of a range of dates, written as the start is. | IsoYearMonthOrDay | No | No direct mapping recorded |
| `inferred` | True when the date was worked out rather than read. | boolean | No | No direct mapping recorded |
| `precision` | How much of the date is known: year, month, day or range. | SourcedDatePrecision | No | No direct mapping recorded |
| `printed` | The date's words as the source prints or writes them. | NonBlankText | No | rico:expressedDate (slot uri) |
| `printed_calendar` | The calendar of the printed words. | PrintedCalendar | No | No direct mapping recorded |
| `start` | The date's start, as far as it is known: YYYY, YYYY-MM or YYYY-MM-DD. | IsoYearMonthOrDay | No | No direct mapping recorded |

Source: `linkml/schema/sourced_entities.yaml`.

## Media of the Pruzhany record

### Media

One held or linked copy of a registered source, as the shared record keeps it: all that the public may see, with the private master file and the private permission besides.

Meaning: rico:Instantiation (class uri).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `alt` | The description for screen readers of what is visible; required for images and documents. | MediaText | No | pc:media_alt (slot uri) |
| `caption` | The caption the site shows, with its language and review. | MediaText | Yes | pc:media_caption (slot uri) |
| `cleared` | Who cleared the medium for the site, by role, and on what day. | MediaDecision | No | pc:media_clearance (slot uri) |
| `conditions_of_access` | The holder's terms of access, as written. | NonBlankText | No | rico:conditionsOfAccess (slot uri) |
| `conditions_of_use` | The holder's terms of use, as written, with no permission inferred from them. | NonBlankText | No | rico:conditionsOfUse (slot uri) |
| `consent` | The private record of the permission to show the medium; never public. | MediaConsent | No | pc:media_consent (slot uri) |
| `credit` | The holder's or the family's credit, as they word it. | NonBlankText | Yes | pc:media_credit (slot uri) |
| `depicted` | The people the picture shows, identified or not, and where. | list of MediaDepicted | Yes | pc:media_depicted (slot uri) |
| `derived` | The served copies of the picture, one for each exported width. | list of MediaDerivative; minimum items: 1 | No | pc:media_derived (slot uri) |
| `duration` | The master's length in seconds, for sound and film. | NonNegativeNumber | No | pc:media_duration (slot uri) |
| `family_words` | The family's words about the medium, quoted from a source. | MediaFamilyWords | No | pc:media_family_words (slot uri) |
| `height` | The master's height in pixels, after orientation. | PositiveInteger | No | rico:height (slot uri) |
| `id` | The medium's id: lowercase letters and digits in parts joined by hyphens. | string; pattern: ^[a-z0-9]+(?:-[a-z0-9]+)*$(?![\s\S]) | Yes | No direct mapping recorded |
| `inscription` | The object's own words, such as writing on the back of a photograph. | MediaText | No | pc:media_inscription (slot uri) |
| `kind` | What the medium is: image, audio, video or document. | MediaKind | Yes | rico:hasRepresentationType (slot uri) |
| `link` | For sound or film: the page on the holder's own host where it can be heard or seen. | string; pattern: ^https://[a-z0-9]+(?:[.-][a-z0-9]+)*(?:/[^\s\\]*)?$(?![\s\S]) | No | pc:media_link (slot uri) |
| `master` | Where the private master file is kept; never public. | MediaMaster | No | pc:media_master (slot uri) |
| `rights` | The rights statement or licence that applies, by its address; when absent, copyright not evaluated. | string; one of: ['http://rightsstatements.org/vocab/InC/1.0/', 'http://rightsstatements.org/vocab/InC-OW-EU/1.0/', 'http://rightsstatements.org/vocab/InC-EDU/1.0/', 'http://rightsstatements.org/vocab/InC-NC/1.0/', 'http://rightsstatements.org/vocab/InC-RUU/1.0/', 'http://rightsstatements.org/vocab/NoC-CR/1.0/', 'http://rightsstatements.org/vocab/NoC-NC/1.0/', 'http://rightsstatements.org/vocab/NoC-OKLR/1.0/', 'http://rightsstatements.org/vocab/NoC-US/1.0/', 'http://rightsstatements.org/vocab/CNE/1.0/', 'http://rightsstatements.org/vocab/UND/1.0/', 'http://rightsstatements.org/vocab/NKC/1.0/', 'https://creativecommons.org/licenses/by/4.0/', 'https://creativecommons.org/licenses/by-sa/4.0/', 'https://creativecommons.org/licenses/by-nd/4.0/', 'https://creativecommons.org/licenses/by-nc/4.0/', 'https://creativecommons.org/licenses/by-nc-sa/4.0/', 'https://creativecommons.org/licenses/by-nc-nd/4.0/', 'https://creativecommons.org/publicdomain/zero/1.0/', 'https://creativecommons.org/publicdomain/mark/1.0/'] | No | pc:media_rights (slot uri) |
| `shows_unidentified` | True when the picture shows people not identified. | boolean | Yes | pc:media_shows_unidentified (slot uri) |
| `source_id` | The source this medium is a copy of, by its id; never the person shown. | NonBlankText | Yes | rico:isOrWasInstantiationOf (slot uri) |
| `transcript` | A document's full text; required for documents. | MediaText | No | pc:media_transcript (slot uri) |
| `width` | The master's width in pixels, after orientation. | PositiveInteger | No | rico:width (slot uri) |
| `withdrawn` | That the medium was withdrawn, on what day and why. | MediaWithdrawal | No | pc:media_withdrawn (slot uri) |

Source: `linkml/schema/media.yaml`.

### MediaConsent

The private record of the permission to show a medium: its basis, who gave it by role, what it covers, the document that holds it and any withdrawal. Never public.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `basis` | What the permission rests on: an institution's terms, the holder's licence, the family's permission, the public domain, or the owner's family papers. | string; one of: ['institution-terms', 'holder-licence', 'family-permission', 'public-domain', 'owner-family-papers'] | Yes | No direct mapping recorded |
| `granted_by` | Who gave the permission, by role; never a person's name. | MediaGrantedBy | Yes | No direct mapping recorded |
| `ref` | The private reference of the document that holds the permission. | NonBlankText | Yes | No direct mapping recorded |
| `scope` | What the permission covers. | MediaConsentScope | Yes | No direct mapping recorded |
| `withdrawn_on` | The day the permission was withdrawn. | IsoDay | No | No direct mapping recorded |

Source: `linkml/schema/media.yaml`.

### MediaConsentScope

What a permission covers: the use, the people shown, and whether people not identified are covered.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `person_ids` | The people the permission covers, by their ids; each must be shown in the medium. | list of NonBlankText | Yes | No direct mapping recorded |
| `unidentified` | True when the permission also covers people shown and not identified. | boolean | Yes | No direct mapping recorded |
| `use` | The use allowed: shown on the site, or shown and downloaded. | string; one of: ['site', 'site+download'] | Yes | No direct mapping recorded |

Source: `linkml/schema/media.yaml`.

### MediaDecision

A review or a clearance: whose role made it (the owner or the project) and on what day.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `on` | The day of the decision. | IsoDay | Yes | No direct mapping recorded |
| `role` | Who decided, by role: the owner or the project; never a person's name. | MediaDecisionRole | Yes | No direct mapping recorded |

Source: `linkml/schema/media.yaml`.

### MediaDepicted

One person a picture shows, identified or not, where in the picture, and on whose identification.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `identified_by` | What identifies the person: the family, a record, or the picture's inscription. | MediaIdentifiedBy | Yes | No direct mapping recorded |
| `person_id` | The person shown, by the person's id; null for a person not identified. | NonBlankText | No | No direct mapping recorded |
| `region` | Where in the picture the person is. | MediaRegion | Yes | No direct mapping recorded |

Source: `linkml/schema/media.yaml`.

### MediaDerivative

One served copy of a picture: a WebP file at one of the exported widths, named by the master's digest, made by resizing alone.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `height` | The copy's actual height in pixels. | PositiveInteger | Yes | No direct mapping recorded |
| `process` | How the copy was made: resizing alone. | string; fixed value: resize | Yes | No direct mapping recorded |
| `url` | The copy's address, ending in its nominal width (zod/media-widths.json). | string; pattern: ^https://pictures\.pruzhanychronicles\.org/media/[0-9a-f]{64}-w(?:100\|400\|800\|1200)\.webp$(?![\s\S]) | Yes | No direct mapping recorded |
| `width` | The copy's actual width in pixels. | PositiveInteger | Yes | No direct mapping recorded |

Source: `linkml/schema/media.yaml`.

### MediaFamilyWords

The family's own words about a medium, quoted from a registered source with the page or part they are on: a public part of a citation, with no private note.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `page` | The page or recorded part the words are on. | NonBlankText | Yes | No direct mapping recorded |
| `quote` | The words, exactly. | NonBlankText | Yes | No direct mapping recorded |
| `quote_english` | English of exactly quote, with based_on.source_text equal to that field's exact bytes and attribution naming the kept English or its person or model. | CitedTranslation | No | pc:site_translation (exact mappings) |
| `quote_language` | Their language, as a BCP 47 tag. | LanguageTag | Yes | No direct mapping recorded |
| `source_id` | The source the words are quoted from, by its id in the record's sources. | NonBlankText | Yes | No direct mapping recorded |

Source: `linkml/schema/media.yaml`.

### MediaFixity

A dated check that a master file still has its digest.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `on` | The day of the check. | IsoDay | Yes | No direct mapping recorded |
| `sha256` | The SHA-256 digest found on that day. | Sha256Hex | Yes | No direct mapping recorded |

Source: `linkml/schema/media.yaml`.

### MediaMaster

Where a medium's private master file is kept: its bucket, its key named by its digest, its digest, its type, its size and its last check. Never public.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `bucket` | The private storage bucket, apart from the page pictures' bucket. | string; pattern: ^[a-z0-9][a-z0-9-]{1,61}[a-z0-9]$(?![\s\S]) | Yes | No direct mapping recorded |
| `bytes` | The file's size in bytes. | PositiveInteger | Yes | No direct mapping recorded |
| `checked` | The last dated check of the file's digest. | MediaFixity | No | No direct mapping recorded |
| `key` | The file's key in the bucket, whose last part is its SHA-256 digest. | string; pattern: ^(?:[a-z0-9_-]+/)*[0-9a-f]{64}$(?![\s\S]) | Yes | No direct mapping recorded |
| `mime` | The file's media type, such as image/tiff. | string; pattern: ^(?:image\|audio\|video\|application)/[a-z0-9][a-z0-9.+-]*$(?![\s\S]) | Yes | No direct mapping recorded |
| `sha256` | The SHA-256 digest of the file. | Sha256Hex | Yes | No direct mapping recorded |

Source: `linkml/schema/media.yaml`.

### MediaPortrait

The picture a person's page shows as their portrait: a reviewed medium and the region of it to show.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `media_id` | The medium, by its id in the record's media. | NonBlankText | Yes | No direct mapping recorded |
| `region` | The part of the picture to show, in its master pixels. | MediaRegion | Yes | No direct mapping recorded |
| `reviewed` | Who chose the portrait, by role, and on what day. | MediaDecision | Yes | No direct mapping recorded |

Source: `linkml/schema/media.yaml`.

### MediaRegion

A rectangle in a medium's master picture, in its own pixels after orientation.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `h` | The height, in pixels. | PositiveInteger | Yes | No direct mapping recorded |
| `w` | The width, in pixels. | PositiveInteger | Yes | No direct mapping recorded |
| `x` | The left edge, in pixels from the picture's left. | NonNegativeInteger | Yes | No direct mapping recorded |
| `y` | The top edge, in pixels from the picture's top. | NonNegativeInteger | Yes | No direct mapping recorded |

Source: `linkml/schema/media.yaml`.

### MediaText

Words about or on a medium (a caption, a description for screen readers, an inscription, a transcript), their language and their review.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `lang` | Their language, as a BCP 47 tag. | LanguageTag | Yes | No direct mapping recorded |
| `reviewed` | Who reviewed the words, by role, and on what day. | MediaDecision | No | No direct mapping recorded |
| `text` | The words. | NonBlankText | Yes | No direct mapping recorded |

Source: `linkml/schema/media.yaml`.

### MediaWithdrawal

That a medium was withdrawn from the site, on what day and why; its record stays.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `on` | The day it was withdrawn. | IsoDay | Yes | No direct mapping recorded |
| `reason` | Why: at the family's or the holder's request, or for an error. | MediaWithdrawalReason | Yes | No direct mapping recorded |

Source: `linkml/schema/media.yaml`.

### PublicMedia

One held or linked copy of a registered source (a photograph, document, recording or film), as the public may see it: what it is, what it shows and says, its review, its terms and its served copies.

Meaning: rico:Instantiation (class uri).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `alt` | The description for screen readers of what is visible; required for images and documents. | MediaText | No | pc:media_alt (slot uri) |
| `caption` | The caption the site shows, with its language and review. | MediaText | Yes | pc:media_caption (slot uri) |
| `cleared` | Who cleared the medium for the site, by role, and on what day. | MediaDecision | No | pc:media_clearance (slot uri) |
| `conditions_of_access` | The holder's terms of access, as written. | NonBlankText | No | rico:conditionsOfAccess (slot uri) |
| `conditions_of_use` | The holder's terms of use, as written, with no permission inferred from them. | NonBlankText | No | rico:conditionsOfUse (slot uri) |
| `credit` | The holder's or the family's credit, as they word it. | NonBlankText | Yes | pc:media_credit (slot uri) |
| `depicted` | The people the picture shows, identified or not, and where. | list of MediaDepicted | Yes | pc:media_depicted (slot uri) |
| `derived` | The served copies of the picture, one for each exported width. | list of MediaDerivative; minimum items: 1 | No | pc:media_derived (slot uri) |
| `duration` | The master's length in seconds, for sound and film. | NonNegativeNumber | No | pc:media_duration (slot uri) |
| `family_words` | The family's words about the medium, quoted from a source. | MediaFamilyWords | No | pc:media_family_words (slot uri) |
| `height` | The master's height in pixels, after orientation. | PositiveInteger | No | rico:height (slot uri) |
| `id` | The medium's id: lowercase letters and digits in parts joined by hyphens. | string; pattern: ^[a-z0-9]+(?:-[a-z0-9]+)*$(?![\s\S]) | Yes | No direct mapping recorded |
| `inscription` | The object's own words, such as writing on the back of a photograph. | MediaText | No | pc:media_inscription (slot uri) |
| `kind` | What the medium is: image, audio, video or document. | MediaKind | Yes | rico:hasRepresentationType (slot uri) |
| `link` | For sound or film: the page on the holder's own host where it can be heard or seen. | string; pattern: ^https://[a-z0-9]+(?:[.-][a-z0-9]+)*(?:/[^\s\\]*)?$(?![\s\S]) | No | pc:media_link (slot uri) |
| `rights` | The rights statement or licence that applies, by its address; when absent, copyright not evaluated. | string; one of: ['http://rightsstatements.org/vocab/InC/1.0/', 'http://rightsstatements.org/vocab/InC-OW-EU/1.0/', 'http://rightsstatements.org/vocab/InC-EDU/1.0/', 'http://rightsstatements.org/vocab/InC-NC/1.0/', 'http://rightsstatements.org/vocab/InC-RUU/1.0/', 'http://rightsstatements.org/vocab/NoC-CR/1.0/', 'http://rightsstatements.org/vocab/NoC-NC/1.0/', 'http://rightsstatements.org/vocab/NoC-OKLR/1.0/', 'http://rightsstatements.org/vocab/NoC-US/1.0/', 'http://rightsstatements.org/vocab/CNE/1.0/', 'http://rightsstatements.org/vocab/UND/1.0/', 'http://rightsstatements.org/vocab/NKC/1.0/', 'https://creativecommons.org/licenses/by/4.0/', 'https://creativecommons.org/licenses/by-sa/4.0/', 'https://creativecommons.org/licenses/by-nd/4.0/', 'https://creativecommons.org/licenses/by-nc/4.0/', 'https://creativecommons.org/licenses/by-nc-sa/4.0/', 'https://creativecommons.org/licenses/by-nc-nd/4.0/', 'https://creativecommons.org/publicdomain/zero/1.0/', 'https://creativecommons.org/publicdomain/mark/1.0/'] | No | pc:media_rights (slot uri) |
| `shows_unidentified` | True when the picture shows people not identified. | boolean | Yes | pc:media_shows_unidentified (slot uri) |
| `source_id` | The source this medium is a copy of, by its id; never the person shown. | NonBlankText | Yes | rico:isOrWasInstantiationOf (slot uri) |
| `transcript` | A document's full text; required for documents. | MediaText | No | pc:media_transcript (slot uri) |
| `width` | The master's width in pixels, after orientation. | PositiveInteger | No | rico:width (slot uri) |
| `withdrawn` | That the medium was withdrawn, on what day and why. | MediaWithdrawal | No | pc:media_withdrawn (slot uri) |

Source: `linkml/schema/media.yaml`.

## The shared record of the Pruzhany record

### Holder

Who holds a source: an institution, a family or a private person, with its outside identifiers and its web host. A private holder's name is never published.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `host` | The holder's web host, without www. | HostName | No | No direct mapping recorded |
| `id` | The holder's id, which sources name. | NonBlankText | Yes | No direct mapping recorded |
| `identifiers` | The holder's outside identifiers, each with its evidence: EHRI's institution id first. | list of PlaceIdentifier; minimum items: 1 | No | rico:hasOrHadIdentifier (slot uri) |
| `kind` | An institution, a family or a private person. | HolderKind | Yes | No direct mapping recorded |
| `name` | The holder's name. | NonBlankText | Yes | rico:hasOrHadName (slot uri) |
| `short_name` | The name the site shows. | NonBlankText | No | rico:hasOrHadName (slot uri) |

Source: `linkml/schema/shared_record.yaml`.

### LifeEventDate

One date of a life event: the words printed with their calendar, or, where no date is printed, the day of the first issue that reported it, or the preferred record statement's date for a death known from records alone.

Meaning: rico:Date (class uri).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `printed` | The date's words as printed. | NonBlankText | No | rico:expressedDate (slot uri) |
| `printed_calendar` | The calendar the date was printed in. | PrintedCalendar | No | rico:expressedDate (related mappings) |
| `qualifier` | reported_in: the day is the first issue's that reported the event, not the day it happened. | string; fixed value: reported_in | No | rico:dateQualifier (slot uri) |
| `record_fact_id` | For a death known from records: the accepted death fact whose date and place describe it, by the fact's id. | NonBlankText | No | pc:site_event_record_date (slot uri) |
| `reported_in` | The day of the first issue that reported the event, where no date is printed. | IsoDay | No | No direct mapping recorded |
| `start` | The printed date normalized, for a date printed in the Gregorian calendar only. | IsoYearMonthOrDay | No | rico:normalizedDateValue (slot uri) |

Source: `linkml/schema/shared_record.yaml`.

### LifeEventMainPerson

One main person of a life event and their part in it (the baby, a parent, the bride, the groom, the boy, the one who died, the one remembered); each part means a declared local subproperty of rico:affectsOrAffected or rico:hasOrHadParticipant (EventParts).

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `part` | The person's part in the event. | EventParts | Yes | No direct mapping recorded |
| `person_id` | The person, by the person's id in the record. | NonBlankText | Yes | No direct mapping recorded |

Source: `linkml/schema/shared_record.yaml`.

### PlaceIdentifier

One identifier of a person, organisation, place or holder, carried only on evidence, never from a match of names. Outside ids are read on their authority's own pages; merged local ids cite the registered source of the adjudicated merge.

Meaning: rico:Identifier (class uri).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `accessed` | The day it was read on its authority's own pages. | IsoDay | Yes | pc:site_identifier_reading (related mappings) |
| `attribution` | Who added it, and on what day. | Attribution | Yes | pc:site_identifier_reading (related mappings) |
| `source_id` | The authority the identifier comes from, a registered source, by its id. | NonBlankText | Yes | rico:hasIdentifierType (slot uri) |
| `type` | old_identifier marks a merged id retained permanently on the surviving record. Absent for an ordinary authority identifier; source_id still names its authority. | IdentifierTypes | No | rico:hasIdentifierType (slot uri) |
| `url` | The identifier's page on the authority's host. | HttpsUri | No | No direct mapping recorded |
| `value` | The identifier as its authority writes it. | NonBlankText | Yes | rico:textualValue (slot uri) |

Source: `linkml/schema/shared_record.yaml`.

### SharedEvent

One life event, once for each happening across every issue (a birth, a wedding, a death, a memorial and so on): its kind, its main people and their parts, its dates and its place.

Meaning: rico:Event (class uri).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `dates` | The event's dates: as printed (in either calendar), or the first report's day, or the preferred record statement's. | list of LifeEventDate; minimum items: 1 | Yes | No direct mapping recorded |
| `description` | A short description in words. | string | No | No direct mapping recorded |
| `evidence_basis` | records_only: a death known from records alone, which no issue prints. | string; fixed value: records_only | No | pc:site_event_evidence_basis (slot uri) |
| `id` | The event's id, which each issue's life events name. | NonBlankText | Yes | No direct mapping recorded |
| `location_id` | Where the event happened, by the place's id. | NonBlankText | No | No direct mapping recorded |
| `main_people` | The people the event is about, each with their part; empty while unresolved. | list of LifeEventMainPerson | Yes | rico:hasOrHadParticipant (slot uri) |
| `name` | The event's name. | NonBlankText | Yes | No direct mapping recorded |
| `proposed_type` | For an event of kind other: the kind proposed for it, awaiting the owner's approval. | NonBlankText | No | No direct mapping recorded |
| `type` | The one kind of the event. | EventTypes | Yes | rico:hasEventType (slot uri) |

Source: `linkml/schema/shared_record.yaml`.

### SharedFact

One source's statement as the shared record keeps it: a fact with its subject, its form and its evidence located on the printed page where the site writer found it.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `attribution` | Who recorded the statement, and on what day. | Attribution | Yes | No direct mapping recorded |
| `citations` | The evidence: where in which sources the statement is found. | list of SiteCitation; minimum items: 1 | Yes | No direct mapping recorded |
| `date` | When, as the source gives it. | SourcedDate | No | No direct mapping recorded |
| `event_id` | The life event the statement concerns, by its id in the record. | NonBlankText | No | No direct mapping recorded |
| `evidence_confidence` | How sure the evidence makes the statement. | Confidence | Yes | rico:relationCertainty (slot uri) |
| `family_id` | The family the statement concerns, by its id; on a membership fact, the family the person belongs to. | NonBlankText | No | rico:isOrWasMemberOf (slot uri); via rico:MembershipRelation |
| `holocaust_related` | True when the statement concerns the Holocaust. | boolean | No | No direct mapping recorded |
| `id` | The fact's id in the record. | NonBlankText | Yes | No direct mapping recorded |
| `identity_confidence` | How sure it is that the statement is about this person. | Confidence | Yes | No direct mapping recorded |
| `organization_id` | The organisation the statement concerns, by its id in the record. | NonBlankText | No | No direct mapping recorded |
| `place_id` | Where, by the place's id in the record. | NonBlankText | No | No direct mapping recorded |
| `proposed_type` | For a statement of type other: the type proposed for it, awaiting the owner's approval. | NonBlankText | No | No direct mapping recorded |
| `qualifiers` | More about the statement, as named texts. | FactQualifiers | No | No direct mapping recorded |
| `related_name` | For kinship: the relative's name, where the relative has no person of their own. | NonBlankText | No | No direct mapping recorded |
| `related_person_id` | For kinship: the relative, by the person's id in the record. | NonBlankText | No | No direct mapping recorded |
| `relationship_type` | For kinship: how the relative is related, from the subject to the relative. | RelationshipTypes | No | No direct mapping recorded |
| `representation` | The form the statement is kept in: structured, prose or an image path. | SharedFactRepresentation | Yes | pc:site_fact_representation (slot uri) |
| `review` | Whether a person has reviewed the statement. | Review | Yes | pc:site_standing (related mappings) |
| `status` | The statement's standing: proposed, accepted, disputed or rejected. | ClaimStatus | Yes | pc:site_standing (related mappings) |
| `subject_id` | Whose statement it is: a person, a family, a place, an organisation, an event or a relation, by its id. | NonBlankText | Yes | pc:site_fact_subject (slot uri) |
| `type` | What the statement is about: a birth, a death, a residence, an occupation and so on. | FactTypes | Yes | No direct mapping recorded |
| `value` | The statement's words or value, such as an occupation. | NonBlankText | No | No direct mapping recorded |

Source: `linkml/schema/shared_record.yaml`.

### SharedFamily

One family of the record: its id, the name shown and its names.

Meaning: ehri:Family (class uri).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `id` | The family's id. | NonBlankText | Yes | No direct mapping recorded |
| `name` | The name the site shows. | NonBlankText | Yes | No direct mapping recorded |
| `names` | The family's names. | list of Name | Yes | No direct mapping recorded |

Source: `linkml/schema/shared_record.yaml`.

### SharedName

One name of a person in the shared record, with its evidence located on the printed page where the site writer found it.

Meaning: rico:AgentName (class uri).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `attribution` | For a supplied name only: who wrote the description, and on what day. | Attribution | No | No direct mapping recorded |
| `citations` | Where the name is found. | list of SiteCitation | No | No direct mapping recorded |
| `kind` | What kind of name it is: printed, birth, married, supplied and so on. | NameKinds | Yes | No direct mapping recorded |
| `lang` | Its language, as a language tag such as yi or en. | SimpleLanguageTag | No | No direct mapping recorded |
| `script` | The script it is written in, as a four-letter ISO 15924 code such as Hebr or Latn. | ScriptCode | Yes | No direct mapping recorded |
| `value` | The name, as written. | NonBlankText | Yes | No direct mapping recorded |

Source: `linkml/schema/shared_record.yaml`.

### SharedOrganization

One organisation of the record: its id, the name shown, its names and evidenced identifiers; its offices and members are sourced facts.

Meaning: ehri:CorporateBody (class uri).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `id` | The organisation's id. | NonBlankText | Yes | No direct mapping recorded |
| `identifiers` | Evidenced identifiers of this organisation, never inferred from a name match. A merged local id is kept here as an old_identifier on the surviving record. | list of PlaceIdentifier; minimum items: 1 | No | rico:hasOrHadIdentifier (slot uri) |
| `name` | The name the site shows. | NonBlankText | Yes | No direct mapping recorded |
| `names` | The organisation's names. | list of Name | Yes | No direct mapping recorded |

Source: `linkml/schema/shared_record.yaml`.

### SharedPerson

One person of the record, across every issue: their id, the name shown, every name they are known by, their gender, what became of them, their portrait and evidenced identifiers.

Meaning: ehri:Person (class uri).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `fate` | What became of the person in the Holocaust, as far as the record shows. | Fate | No | No direct mapping recorded |
| `gender` | The person's gender, or unknown. | Gender | Yes | No direct mapping recorded |
| `id` | The person's id, kept for ever: never renamed, reused or deleted. | NonBlankText | Yes | No direct mapping recorded |
| `identifiers` | Evidenced identifiers of this person, never inferred from a name match. A merged local id is kept here as an old_identifier on the surviving record. | list of PlaceIdentifier; minimum items: 1 | No | rico:hasOrHadIdentifier (slot uri) |
| `name` | The name the site shows. | NonBlankText | Yes | No direct mapping recorded |
| `names` | Every name the person is known by, printed or supplied, with where it is found. | list of SharedName | Yes | rico:hasOrHadAgentName (slot uri) |
| `portrait` | The reviewed picture and region the person's page shows. | MediaPortrait | No | pc:media_portrait (slot uri) |

Source: `linkml/schema/shared_record.yaml`.

### SharedPlace

One place of the record: its names, its kind, the place it lies in, its coordinates and its outside identifiers.

Meaning: rico:Place (class uri).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `coordinates` | Where it lies: latitude then longitude, in degrees. | list of Coordinate; minimum items: 2; maximum items: 2 | No | rico:geographicalCoordinates (slot uri) |
| `id` | The place's id. | NonBlankText | Yes | No direct mapping recorded |
| `identifiers` | The place's outside identifiers, each with its evidence. | list of PlaceIdentifier; minimum items: 1 | No | rico:hasOrHadIdentifier (slot uri) |
| `name` | The name the site shows. | NonBlankText | Yes | No direct mapping recorded |
| `names` | The place's names. | list of Name | Yes | No direct mapping recorded |
| `parent_id` | The place it lies in, by its id. | NonBlankText | No | rico:isOrWasPartOf (slot uri) |
| `type` | What kind of place it is: a city, a town, a street, a camp and so on. | LocationTypes | Yes | No direct mapping recorded |

Source: `linkml/schema/shared_record.yaml`.

### SharedRecord

The shared record whole: its version, the vocabulary version it uses, and every person, family, place, organisation, event, source, holder, fact, relation and medium.

Meaning: pc:site_shared_record (class uri).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `events` | Every life event, once for each happening. | list of SharedEvent | Yes | No direct mapping recorded |
| `facts` | Every sourced fact. | list of SharedFact | Yes | No direct mapping recorded |
| `families` | Every family. | list of SharedFamily | Yes | No direct mapping recorded |
| `holders` | Every holder of a source. | list of Holder | No | No direct mapping recorded |
| `media` | Every medium held or linked beside a person. | list of Media | No | No direct mapping recorded |
| `organizations` | Every organisation. | list of SharedOrganization | Yes | No direct mapping recorded |
| `persons` | Every person. | list of SharedPerson | Yes | No direct mapping recorded |
| `places` | Every place. | list of SharedPlace | Yes | No direct mapping recorded |
| `relations` | Every sourced relation between people. | list of SourcedRelation | Yes | No direct mapping recorded |
| `sources` | Every registered source. | list of Source | Yes | No direct mapping recorded |
| `version` | The version of the record's shape. | string; fixed value: 1 | Yes | No direct mapping recorded |
| `vocabulary_version` | The version of the sourced-entities vocabulary the record uses. | string; fixed value: 1.3.0 | Yes | No direct mapping recorded |

Source: `linkml/schema/shared_record.yaml`.

### SiteCitation

A citation as the shared record keeps it: an older one as it was written, or one the site writer locates on the printed page, with the addresses of the words it quotes.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `accessed` | The day a person read the record. | IsoDay | No | No direct mapping recorded |
| `addresses` | Where on the page pictures the quoted words are printed. | list of PrintedAddress; minimum items: 1 | No | No direct mapping recorded |
| `edition_date` | The day of the paper's issue cited, written YYYY-MM-DD. | string | No | No direct mapping recorded |
| `locator` | An internal pointer into the project's files; never published and never a holder's record number. | NonBlankText | No | pc:site_citation_locator (slot uri) |
| `note` | Our private note on the evidence; never published. | string | No | No direct mapping recorded |
| `page` | The page, folio or entry cited. | string | No | No direct mapping recorded |
| `public_note` | Our reviewed words for the page about this evidence, apart from the record's quote. | NonBlankText | No | pc:site_citation_public_note (slot uri) |
| `quote` | The record's own words, exactly. | string | No | No direct mapping recorded |
| `quote_english` | English of exactly quote, with based_on.source_text equal to that field's exact bytes and attribution naming the kept English or its person or model. | CitedTranslation | No | pc:site_translation (exact mappings) |
| `quote_language` | The quote's language, where it is not the source's (a translation). | LanguageTag | No | rico:hasOrHadLanguage (slot uri) |
| `record_id` | The holder's own number for the record, such as a Yad Vashem record number. | string | No | rico:hasOrHadIdentifier (slot uri) |
| `record_type` | The holder's own type of the record, such as Page of Testimony. | NonBlankText | No | rico:hasDocumentaryFormType (slot uri) |
| `reference_code` | The holder's reference of the document cited, where the source is a set of many. | NonBlankText | No | rico:hasOrHadIdentifier (slot uri) |
| `scan` | The scan or image cited. | string | No | No direct mapping recorded |
| `source_id` | The record the statement rests on (the original where it is known), by its id in the record's sources. | NonBlankText | Yes | rico:isEvidencedBy (slot uri) |
| `time` | The time in a recording. | string | No | No direct mapping recorded |
| `unit_id` | The piece of the paper cited, by its content item id. | string | No | No direct mapping recorded |
| `url` | The record's web address. | HttpsUri | No | No direct mapping recorded |
| `via` | The one source actually read, a copy or a transcription of the original, by its id. | NonBlankText | No | No direct mapping recorded |

Source: `linkml/schema/shared_record.yaml`.

### SourcedRelation

One source's statement that a person is related to another, from the subject to the relative, of a released kinship type, or of type other with a proposed type.

Meaning: rico:Relation (class uri).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `attribution` | Who recorded the statement, and on what day. | Attribution | Yes | No direct mapping recorded |
| `citations` | The evidence: where in which sources the relation is found. | list of SiteCitation; minimum items: 1 | Yes | No direct mapping recorded |
| `date` | When, as the source gives it. | SourcedDate | No | No direct mapping recorded |
| `event_id` | The life event the statement concerns, by its id in the record. | NonBlankText | No | No direct mapping recorded |
| `evidence_confidence` | How sure the evidence makes the statement. | Confidence | Yes | rico:relationCertainty (slot uri) |
| `family_id` | The family the relation concerns, by its id. | NonBlankText | No | No direct mapping recorded |
| `holocaust_related` | True when the statement concerns the Holocaust. | boolean | No | No direct mapping recorded |
| `id` | The fact's id in the record. | NonBlankText | Yes | No direct mapping recorded |
| `identity_confidence` | How sure it is that the statement is about this person. | Confidence | Yes | No direct mapping recorded |
| `organization_id` | The organisation the statement concerns, by its id in the record. | NonBlankText | No | No direct mapping recorded |
| `place_id` | Where, by the place's id in the record. | NonBlankText | No | No direct mapping recorded |
| `proposed_type` | For a statement of type other: the type proposed for it, awaiting the owner's approval. | NonBlankText | No | No direct mapping recorded |
| `qualifiers` | More about the statement, as named texts. | FactQualifiers | No | No direct mapping recorded |
| `related_name` | For kinship: the relative's name, where the relative has no person of their own. | NonBlankText | No | No direct mapping recorded |
| `related_person_id` | For kinship: the relative, by the person's id in the record. | NonBlankText | No | No direct mapping recorded |
| `relationship_type` | For kinship: how the relative is related, from the subject to the relative. | RelationshipTypes | No | No direct mapping recorded |
| `review` | Whether a person has reviewed the statement. | Review | Yes | pc:site_standing (related mappings) |
| `shown` | Who allowed the relative to be shown on the person's page, and on what day; never evidence of a death. | Attribution | No | pc:site_display_permission (slot uri) |
| `status` | The statement's standing: proposed, accepted, disputed or rejected. | ClaimStatus | Yes | pc:site_standing (related mappings) |
| `subject_id` | The person the relation goes from, by the person's id. | NonBlankText | Yes | pc:site_fact_subject (slot uri) |
| `type` | kinship for a released relationship type; other, with a proposed type, for one not yet released. | FactTypes; one of: ['kinship', 'other'] | Yes | No direct mapping recorded |
| `value` | The statement's words or value, such as an occupation. | NonBlankText | No | No direct mapping recorded |

Source: `linkml/schema/shared_record.yaml`.

## Shared compatibility shapes of the Pruzhany record

### ExternalReference

A reference to a record in an outside database or resource, such as a page of testimony at Yad Vashem.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `notes` | Notes on the record. | string | No | No direct mapping recorded |
| `record_id` | The record's identifier in that database. | string | No | No direct mapping recorded |
| `source` | The database or resource, by name, such as yad_vashem or jri_poland. | string | Yes | No direct mapping recorded |
| `url` | The record's address; null for a citation of evidence that was looked for and not found. | string | No | No direct mapping recorded |
| `verified` | True when a person has reviewed and confirmed the reference. | boolean | No | No direct mapping recorded |

Source: `linkml/schema/shared.yaml`.

## The fates list of the Pruzhany record

### FatesList

The fates list: its people, its counts and its notes.

Meaning: pc:fates_list (class uri).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `counts` | The list's counts, so that a page never counts for itself. | FatesListCounts | Yes | No direct mapping recorded |
| `notes` | What the counts count, in plain English, the people with no age among them. | list of NonBlankText | Yes | No direct mapping recorded |
| `people` | Everyone printed in the paper whose fate the record knows, by name as shown. | list of FatesListPerson | Yes | No direct mapping recorded |

Source: `linkml/schema/fates_list.yaml`.

### FatesListAge

How a person's age is known, and whether it marks a child.

Meaning: pc:fates_list_age (class uri).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `announced` | The earliest published piece that announced the person's birth. | FatesListPiece | No | No direct mapping recorded |
| `birth_year` | The one year of birth the person's own records give. | BirthYear | No | No direct mapping recorded |
| `birth_years` | The years of birth that disagree, in order. | list of BirthYear; minimum items: 2 | No | No direct mapping recorded |
| `child` | True for a child: one year of birth of 1925 or later, or a birth the paper announced. | boolean | Yes | pc:fates_list_child (slot uri) |
| `fact_ids` | The shared record's birth statements that give the year. | list of NonBlankText; minimum items: 1 | No | No direct mapping recorded |
| `known_by` | How the age is known: one year of birth, a birth the paper announced, or years that disagree. | AgeKnownBy | Yes | No direct mapping recorded |

Source: `linkml/schema/fates_list.yaml`.

### FatesListArchiveCount

How many people an archive's database names, and how many of them with an address.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `archive` | The archive's name. | NonBlankText | Yes | No direct mapping recorded |
| `people` | The people its records name. | NonNegativeInteger | Yes | No direct mapping recorded |
| `people_with_address` | The people with at least one of its records at the record's own address. | NonNegativeInteger | Yes | No direct mapping recorded |
| `source_id` | The database as the shared record's source id. | NonBlankText | Yes | No direct mapping recorded |

Source: `linkml/schema/fates_list.yaml`.

### FatesListCounts

The list's counts.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `birth_year_known` | The people whose own records give one year of birth, children or not. | NonNegativeInteger | Yes | No direct mapping recorded |
| `birth_years_disagree` | The people whose own records give years of birth that disagree. | NonNegativeInteger | Yes | No direct mapping recorded |
| `children` | The people marked as children. | NonNegativeInteger | Yes | No direct mapping recorded |
| `children_by_announcement` | The children marked because the paper announced their birth. | NonNegativeInteger | Yes | No direct mapping recorded |
| `children_by_birth_year` | The children marked by one year of birth of 1925 or later. | NonNegativeInteger | Yes | No direct mapping recorded |
| `no_age` | The people with no age in the record; they are not marked as children. | NonNegativeInteger | Yes | No direct mapping recorded |
| `outside_records` | For each archive's database, how many people its records name. | list of FatesListArchiveCount | Yes | No direct mapping recorded |
| `people` | The people on the list. | NonNegativeInteger | Yes | No direct mapping recorded |
| `perished_confirmed` | The people who perished. | NonNegativeInteger | Yes | No direct mapping recorded |
| `perished_probable` | The people who probably perished. | NonNegativeInteger | Yes | No direct mapping recorded |
| `survived_confirmed` | The people who survived. | NonNegativeInteger | Yes | No direct mapping recorded |
| `survived_probable` | The people who probably survived. | NonNegativeInteger | Yes | No direct mapping recorded |
| `with_date` | The people whose fate the record dates. | NonNegativeInteger | Yes | No direct mapping recorded |
| `with_place` | The people whose fate the record places somewhere. | NonNegativeInteger | Yes | No direct mapping recorded |

Source: `linkml/schema/fates_list.yaml`.

### FatesListDate

A normalized date: its start, how precise it is and, for a range, its end.

Meaning: rico:Date (class uri).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `end` | The end of a range of dates, written as the start is. | IsoYearMonthOrDay | No | No direct mapping recorded |
| `precision` | How much of the date is known: year, month, day or range. | SourcedDatePrecision | No | No direct mapping recorded |
| `start` | The date's start, as far as it is known: YYYY, YYYY-MM or YYYY-MM-DD. | IsoYearMonthOrDay | Yes | No direct mapping recorded |

Source: `linkml/schema/fates_list.yaml`.

### FatesListFateDetail

Where or when one of the person's own fate statements, or the death event it names, places the fate.

Meaning: rico:Event (close mappings).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `date` | The date, as the record holds it structured; its printed words are never carried. | FatesListDate | No | No direct mapping recorded |
| `kind` | The kind of statement: death, survival or deportation. | FateDetailKind | Yes | No direct mapping recorded |
| `place_id` | The place's id in the shared record. | string; pattern: ^location-[A-Za-z0-9_-]+$ | No | rico:PlaceRelation (related mappings) |
| `place_name` | The place's name in the shared record. | NonBlankText | No | No direct mapping recorded |

Source: `linkml/schema/fates_list.yaml`.

### FatesListOutsideRecord

A record an archive holds about the person: the archive, the database it is in, the record's type and id as the archive gives them, and its own address where the record has one.

Meaning: rico:Record (close mappings).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `archive` | The archive's name, as the shared record's holder gives it. | NonBlankText | Yes | rico:hasOrHadHolder (related mappings) |
| `collection` | The database's title, as the shared record's source gives it. | NonBlankText | Yes | No direct mapping recorded |
| `record_id` | The archive's id for the record. | NonBlankText | Yes | rico:hasOrHadIdentifier (related mappings) |
| `record_type` | The record's type as the archive names it, from the record's citations, such as Page of Testimony; absent where they name none. | NonBlankText | No | rico:hasDocumentaryFormType (related mappings) |
| `source_id` | The archive's database as the shared record's source id, such as yad-vashem. | NonBlankText | Yes | No direct mapping recorded |
| `url` | The record's own address at the archive, never a scan or file address; absent where the record has none. | ArchiveAddress | No | No direct mapping recorded |

Source: `linkml/schema/fates_list.yaml`.

### FatesListPerson

One person on the list: who, the fate, where the paper first prints them, where and when the fate is placed, the archives' records about them and how their age is known.

Meaning: ehri:Person (close mappings).

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `age` | How the person's age is known; absent where the record gives no age. | FatesListAge | No | No direct mapping recorded |
| `confidence` | How sure the fate is: confirmed or probable. | FatesListConfidence | Yes | No direct mapping recorded |
| `fate_details` | Where and when the person's own death, survival and deportation statements place the fate, as the record holds them structured. | list of FatesListFateDetail; minimum items: 1 | No | No direct mapping recorded |
| `first_mention` | The earliest published piece that prints the person. | FatesListPiece | Yes | pc:site_mention (slot uri) |
| `name` | The person's name as the site shows it. | NonBlankText | Yes | No direct mapping recorded |
| `outcome` | The record's fate: perished or survived. | FatesListOutcome | Yes | No direct mapping recorded |
| `outside_records` | The archives' records about the person that the record cites. | list of FatesListOutsideRecord; minimum items: 1 | No | No direct mapping recorded |
| `person_id` | The person's id in the shared record; the site's person page has this address. | string; pattern: ^person-[A-Za-z0-9_-]+$ | Yes | No direct mapping recorded |
| `printed_name` | The person's name in Yiddish as the paper prints it, where the record has it. | NonBlankText | No | No direct mapping recorded |

Source: `linkml/schema/fates_list.yaml`.

### FatesListPiece

A published piece of an edition of the paper.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `content_item_id` | The piece's id, such as cu-1938-12-16-i0105, with another paper's lowercase code after cu- for any paper but the first, such as cu-abcd-1938-12-16-i0105. | string; pattern: ^cu-(?:[a-z]+-)?\d{4}-\d{2}-\d{2}-i\d{4}$(?![\s\S]) | Yes | No direct mapping recorded |
| `edition_date` | The edition's day, written YYYY-MM-DD. | IsoDay | Yes | No direct mapping recorded |

Source: `linkml/schema/fates_list.yaml`.

## The physical page in Impresso's stored format

### PhysicalLine

One line with a box and ordered OCR tokens.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `c` | A box [x, y, width, height] in pixels of this page's picture, with origin at its upper left. Impresso requires exactly four integers, without a nonnegative or positive bound. It is an array, not an object with invented coordinate fields. | list of integer; minimum items: 4; maximum items: 4 | Yes | No direct mapping recorded |
| `t` | OCR tokens in line order; Impresso permits an empty list. | list of PhysicalWord | Yes | No direct mapping recorded |

Source: `linkml/schema/physical.yaml`.

### PhysicalPage

One Impresso page file, with its picture metadata and physical text hierarchy. Impresso allows unknown properties at every object level; no such properties are defined here. Exactly one image key and at least one timestamp key must be present.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `cc` | Whether legacy coordinates were converted or rescaled to the IIIF picture frame. | boolean | No | No direct mapping recorded |
| `cdt` | Legacy JSON creation timestamp; Impresso validates a string without a date format. | string | No | No direct mapping recorded |
| `fh` | Facsimile height in pixels; present together with fw, with no bound in Impresso. | integer | No | No direct mapping recorded |
| `fw` | Facsimile width in pixels; present together with fh, with no bound in Impresso. | integer | No | No direct mapping recorded |
| `id` | Impresso's canonical page identifier; for example FABLE-1900-01-01-a-p0001. | string; pattern: ^[A-Za-z][A-Za-z0-9_]*-\d{4}-\d{2}-\d{2}-[a-z]{1,2}-p[0-9]{4}$ | Yes | No direct mapping recorded |
| `iiif` | Deprecated IIIF manifest URI, retained for compatibility; Impresso validates plain text, not URI syntax. Exactly one of this and iiif_img_base_uri is present. | string | No | No direct mapping recorded |
| `iiif_img_base_uri` | Base IIIF image URI without a suffix; Impresso validates plain text, not URI syntax. | string | No | No direct mapping recorded |
| `r` | Regions in page order; an empty list is accepted by Impresso. | list of PhysicalRegion | Yes | No direct mapping recorded |
| `sm` | Original source medium; present together with st. | string; one of: ['print', 'typescript'] | No | No direct mapping recorded |
| `st` | Media source type; present together with sm. Newspaper requires print; radio_broadcast requires typescript. | string; one of: ['newspaper', 'radio_broadcast', 'radio_magazine', 'radio_schedule', 'monograph', 'encyclopedia'] | No | No direct mapping recorded |
| `ts` | JSON creation timestamp, intended as YYYY-MM-DDTHH:MM:SSZ; Impresso imposes no format constraint. At least one of ts and cdt is present; both are allowed. | string | No | No direct mapping recorded |

Source: `linkml/schema/physical.yaml`.

### PhysicalParagraph

One ordered group of lines in a region, optionally with its own box; no computed id is assigned to paragraphs by this contract.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `c` | A box [x, y, width, height] in pixels of this page's picture, with origin at its upper left. Impresso requires exactly four integers, without a nonnegative or positive bound. It is an array, not an object with invented coordinate fields. | list of integer; minimum items: 4; maximum items: 4 | No | No direct mapping recorded |
| `l` | Lines in paragraph order, including an empty list if stored that way. | list of PhysicalLine | Yes | No direct mapping recorded |

Source: `linkml/schema/physical.yaml`.

### PhysicalRegion

One region of the page, with a box, ordered paragraphs and optional semantic links.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `c` | A box [x, y, width, height] in pixels of this page's picture, with origin at its upper left. Impresso requires exactly four integers, without a nonnegative or positive bound. It is an array, not an object with invented coordinate fields. | list of integer; minimum items: 4; maximum items: 4 | Yes | No direct mapping recorded |
| `p` | Paragraphs in region order; Impresso permits zero, one or several. | list of PhysicalParagraph | Yes | No direct mapping recorded |
| `pOf` | Canonical content-item id, absent or null when no item is assigned. | string | No | No direct mapping recorded |
| `section_pOf` | Content-item ids grouped by this section-heading region. The list may be absent or null; Impresso also permits null members and empty lists. | list of string | No | No direct mapping recorded |

Source: `linkml/schema/physical.yaml`.

### PhysicalWord

One OCR token (a word or word part), with its own box and surface text.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `c` | A box [x, y, width, height] in pixels of this page's picture, with origin at its upper left. Impresso requires exactly four integers, without a nonnegative or positive bound. It is an array, not an object with invented coordinate fields. | list of integer; minimum items: 4; maximum items: 4 | Yes | No direct mapping recorded |
| `gn` | Glue next: true means no following whitespace. When absent readers assume false; the schema inserts no default. | boolean | No | No direct mapping recorded |
| `hy` | Whether this token is the first part of a hyphenated word, including the hyphen. Readers assume false when absent; the schema inserts no default. | boolean | No | No direct mapping recorded |
| `nf` | Normalized dehyphenated form on the latter part or parts of a hyphenated word. | string | No | No direct mapping recorded |
| `s` | Style id in the separate issue file's s list; no style fields are added here. | integer | No | No direct mapping recorded |
| `tx` | Token surface text, including empty text if stored that way. | string | Yes | No direct mapping recorded |

Source: `linkml/schema/physical.yaml`.

## Impresso canonical issue external contract

### ImpressoIssue

Logical representation of the contents of a canonical issue (newspaper or broadcast).

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `cdt` | Creation date timestamp (of the JSON file). | string | No | No direct mapping recorded |
| `consolidated` | True if this issue is consolidated, and contains additional language identification and ocrqa information. | boolean | No | No direct mapping recorded |
| `consolidated_ts_original` | Creation date timestamp (in '%Y-%m-%dT%H:%M:%SZ' format) of the original issue which was consolidated into this object. Only defined if `consolidated==True`. | string; pattern: ^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}Z$ | No | No direct mapping recorded |
| `i` | The content item(s) contained in the newspaper/radio_broadcast issue. Upstream places required m on the array, where JSON Schema does not apply it; the entry metadata is therefore optional. | list of ImpressoIssueItem | Yes | No direct mapping recorded |
| `id` | Canonical ID of the newspaper or radio broadcast issue (e.g. GDL-1900-01-02-a, or SOC_CJ-1940-07-22-a) | string; pattern: ^[A-Za-z][A-Za-z0-9_]*-\d{4}-\d{2}-\d{2}-[a-z]{1,2}$ | Yes | No direct mapping recorded |
| `iiif_manifest_uri` | URI for the issue's manifest in the IIIF Presentation API. The field is present only when a meaningful URI is available. | string | No | No direct mapping recorded |
| `is_exact_date` | False if the date assigned to the issue is known to be inexact or approximated, True or undefined otherwise. | boolean | No | No direct mapping recorded |
| `media_title_variant` | Variant title of the media title this CI is from (mainly in the case of BL newspapers). The field is present only when a meaningful variant title is available. | string | No | No direct mapping recorded |
| `n` | Notes. | string | No | No direct mapping recorded |
| `olr` | True if optical layout recognition was applied to the issue/bulletin this content item originates from. | boolean | No | No direct mapping recorded |
| `pp` | Canonical IDs of pages in the issue, without file extension (e.g. GDL-1900-01-02-a-p0004). In the case `sm` is in [`print`, `typescript`]. | list of string; pattern: ^[A-Za-z][A-Za-z0-9_]*-\d{4}-\d{2}-\d{2}-[a-z]{1,2}-p[0-9]{4}$ | No | No direct mapping recorded |
| `provided_metadata` | Minimally preprocessed issue-level metadata included by the provider institution, especially useful for radio data (sm=audio). | string | No | No direct mapping recorded |
| `rc` | Radio channel, if applicable (st=='radio_broadcast'). The field is present only when a meaningful value is available. | string | No | No direct mapping recorded |
| `rp` | Radio program if applicable (st=='radio_broadcast'). The field is present only when a meaningful program name is available. | string | No | No direct mapping recorded |
| `rr` | Canonical ID of audio record of the issue (in list for consistency), without file extension (e.g. INA-1900-01-02-a-r0004). In the case `sm`==`audio`. | list of string; pattern: ^[A-Za-z][A-Za-z0-9_]*-\d{4}-\d{2}-\d{2}-[a-z]{1,3}-r[0-9]{4}$ | No | No direct mapping recorded |
| `s` | The text style as defined in the OCR output. Each style consists of: - a name (`id`) - a type-face (`f`) - a font-size (`fs`) - a color (`rgb`). | list of ImpressoStyle | No | No direct mapping recorded |
| `sm` | Source medium, format in which the media was originally produced. If `tp == radio_broadcast`, this is typically `typescript` or `audio`. | string; one of: ['print', 'typescript', 'audio'] | No | No direct mapping recorded |
| `st` | Type of media source. Should be a value the impresso-essentials.utils SourceType enum. | string; one of: ['newspaper', 'radio_broadcast', 'radio_magazine', 'radio_schedule', 'monograph', 'encyclopedia'] | No | No direct mapping recorded |
| `ts` | Creation date timestamp (in '%Y-%m-%dT%H:%M:%SZ' format). If consolidated==True, this is the consolidated timestamp (the original creation timestamp can be found in consolidated_timestamp_original); otherwise it is the original creation timestamp. | string; pattern: ^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}Z$ | No | No direct mapping recorded |

Source: `linkml/schema/impresso_issue.yaml`.

### ImpressoIssueItem

A content item (e.g. article, advertisement, radio broadcast, etc.)

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `c` | Coordinates (xywh format or [HPOS, VPOS, WIDTH, HEIGHT]) of image-region corresponding to the content-item depending on its type (if `tp == image`). NOTE: the 'null' option should be removed to prevent tables from having coordinates. | list of integer; minimum items: 4 | No | No direct mapping recorded |
| `l` | Legacy sections or components of the content item in the original OCR/OLR. They are meant to enable the reassignation of Impresso CIs (and enrichments) to the original OCR/OLR files. | ImpressoLegacy | No | No direct mapping recorded |
| `m` | Metadata about the content item. | ImpressoMetadata | No | No direct mapping recorded |
| `pOf` | Article/content-item to which the image is attached (if `tp == image`). | string | No | No direct mapping recorded |
| `section_title` | A section title grouping content items, with its original OCR components. | ImpressoIssueSection | No | No direct mapping recorded |

Source: `linkml/schema/impresso_issue.yaml`.

### ImpressoIssueSection

A section title grouping content items, with its original OCR components.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `composing_ci_ids` | A section title grouping content items, with its original OCR components.composing_ci_ids. | list of string | Yes | No direct mapping recorded |
| `heading_legacy_parts` | A section title grouping content items, with its original OCR components.heading_legacy_parts. | list of ImpressoLegacyPart | Yes | No direct mapping recorded |
| `section_id` | A section title grouping content items, with its original OCR components.section_id. | string | Yes | No direct mapping recorded |
| `title_text` | A section title grouping content items, with its original OCR components.title_text. | string | Yes | No direct mapping recorded |

Source: `linkml/schema/impresso_issue.yaml`.

### ImpressoLegacy

Legacy sections or components of the content item in the original OCR/OLR. They are meant to enable the reassignation of Impresso CIs (and enrichments) to the original OCR/OLR files.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `id` | ID of the sections or components used to compose the CI in the original OCR/OLR files. | string | No | No direct mapping recorded |
| `parts` | List of parts of the given section or components. Exact contents can vary, will typically be composed of the metadata at disposal in the OCR/OLR. | list of ImpressoLegacyPart | No | No direct mapping recorded |
| `source` | Source image or OCR/OLR file name. | string | No | No direct mapping recorded |

Source: `linkml/schema/impresso_issue.yaml`.

### ImpressoLegacyPart

One original OCR component retained for tracing a content item back to its source.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `comp_fileid` | ID of the ALTO file the component comes from. | string | No | No direct mapping recorded |
| `comp_id` | ID of the part. | string | No | No direct mapping recorded |
| `comp_page_no` | Page number of the component. | string | No | No direct mapping recorded |
| `comp_role` | Role of the component part (eg. heading, body, etc). | string | No | No direct mapping recorded |

Source: `linkml/schema/impresso_issue.yaml`.

### ImpressoMetadata

Metadata for an entry in the canonical issue, including its page or audio references.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `archival_note` | Plaintext archival note or description concerning the content item. In case of audio radio broadcasts, this corresponds to the content summary provided with the metadata. The field is present only when a meaningful note is available. | string | No | No direct mapping recorded |
| `consolidated_char_len` | Character count of the consolidated text for the content item. May be null if there is no text. Only defined if `consolidated==True`. | integer; minimum: 0 | No | No direct mapping recorded |
| `consolidated_langident_run_id` | Run ID corresponding to the lang ID process used to obtain the `consolidated_language` value. Only defined if `consolidated==True`. | string | No | No direct mapping recorded |
| `consolidated_lg` | Computed language of the content item. Only defined if `consolidated==True`. | string; pattern: ^[a-z]{2,3}$ | No | No direct mapping recorded |
| `consolidated_ocrqa` | Estimated OCR quality, between 0 and 1. May be null if there is no text or not enough text to compute an estimate. Only defined if `consolidated==True`. | double; minimum: 0; maximum: 1 | No | No direct mapping recorded |
| `consolidated_reocr_applied` | True if the CI's text went through the re-OCRisation process. Only defined if `consolidated==True`. | boolean | No | No direct mapping recorded |
| `consolidated_reocr_model_id` | Model ID or name corresponding to the re-OCR process. Only defined if `consolidated==True` and `consolidated_re_ocr_applied==True`. | string | No | No direct mapping recorded |
| `consolidated_reocr_run_id` | Run ID corresponding to the re-OCR process. Only defined if `consolidated==True` and `consolidated_re_ocr_applied==True`. | string | No | No direct mapping recorded |
| `id` | Content item ID (e.g. `GDL-1900-01-02-a-i0001`). | string; pattern: ^[A-Za-z][A-Za-z0-9_]*-\d{4}-\d{2}-\d{2}-[a-z]{1,2}-i[0-9]{4}$ | Yes | No direct mapping recorded |
| `iiif_link` | IIIF image link, depending on content item type (if `tp == image`). The field is present only when a meaningful link is available. It should follow the format: '{scheme}://{server}/{prefix}/{identifier}/info.json'. | string | No | No direct mapping recorded |
| `l` | Language of the content item (deprecated). | string | No | No direct mapping recorded |
| `lg` | Language of the content item. | string | Yes | No direct mapping recorded |
| `lg_original` | Language of the content item in the original OCR/OLR. Only defined if `consolidated==True`. | string | No | No direct mapping recorded |
| `pp` | Page numbers over which the content item spans, in the case `sm` is in [`print`, `typescript`]. | list of integer | No | No direct mapping recorded |
| `ro` | Reading order index of the content item, for the table of contents view on the interface. If not defined, the CI number (after 'i' in the ID) should be used. | integer | No | No direct mapping recorded |
| `rr` | Record numbers over which the content item spans, in the case `sm` is `audio`. | list of integer | No | No direct mapping recorded |
| `speakers` | List of speakers (names or IDs based on availabilities) within boradcast. | list of string | No | No direct mapping recorded |
| `t` | Title of the content item. The field is present only when a meaningful title is available. | string | No | No direct mapping recorded |
| `tp` | Type of the content item. | string; one of: ['article', 'ad', 'image', 'table', 'death_notice', 'weather', 'page', 'radio_bulletin', 'radio_broadcast_episode', 'chronicle', 'chapter', 'discussion', 'entertainment'] | Yes | No direct mapping recorded |
| `var_t` | Deprecated, replaced by `media_title_variant` at issue's top-level. Variant title of the media title this CI is from (only in the case of BL newspapers). The field is present only when a meaningful variant title is available. | string | No | No direct mapping recorded |

Source: `linkml/schema/impresso_issue.yaml`.

### ImpressoStyle

One text style from the original OCR, identified locally within the issue.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `f` | Font name | string | No | No direct mapping recorded |
| `fs` | Font size | double | No | No direct mapping recorded |
| `id` | Local ID of the style | integer | Yes | No direct mapping recorded |
| `rgb` | Color of the text (in RGB). | list of integer; minimum items: 3 | No | No direct mapping recorded |

Source: `linkml/schema/impresso_issue.yaml`.

## Impresso rebuilt paper content item external contract

### ImpressoContentItem

This schema defines the JSON representation of a paper-based content item — either printed or typewritten. A content item corresponds to any logical segmentation unit of a digitised media production, at or below the page level for printed documents. In newspapers, for example, an article is a typical type of content item.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `cc` | True if image box coordinates are known to be correct (eg. have been checked, converted or rescaled), False otherwise | boolean | No | No direct mapping recorded |
| `consolidated` | True if the issue this CI comes from was consolidated, meaning it contains additional language identification and ocrqa information. | boolean | No | No direct mapping recorded |
| `consolidated_ocrqa` | Estimated OCR quality, between 0 and 1. May be null if there is no text or not enough text to compute an estimate. | double; minimum: 0; maximum: 1 | No | No direct mapping recorded |
| `consolidated_reocr_applied` | True if the CI's text went through the re-OCRisation process. | boolean | No | No direct mapping recorded |
| `d` | Date of publication of issue or broadcast to which the content item belongs to in yyyy-mm-dd format. | string; pattern: ^[0-9]{4}-[0-9]{2}-[0-9]{2}$ | No | No direct mapping recorded |
| `ft` | The rebuilt full text. | string | No | No direct mapping recorded |
| `id` | The unique identifier for a content item (CI), (e.g. GDL-1900-01-02-a-i0001, or SOC_CJ-1940-07-22-a-i0001) | string; pattern: ^[A-Za-z][A-Za-z0-9_]*-\d{4}-\d{2}-\d{2}-[a-z]{1,2}-i[0-9]{4}$ | Yes | No direct mapping recorded |
| `is_exact_date` | False if the date assigned to the issue is known to be inexact or approximated, True or undefined otherwise. | boolean | No | No direct mapping recorded |
| `lb` | text offsets of physical line breaks (relative to 'ft' field) | list of integer | No | No direct mapping recorded |
| `lg` | Language of the content item's text, expressed as a two-letter ISO 639-1 language code. | string; pattern: ^[a-z]{2,3}$ | No | No direct mapping recorded |
| `lg_original` | Language of the content item in the original OCR/OLR. Only defined if the content-item was consolidated. | string | No | No direct mapping recorded |
| `media_title_variant` | Variant title of the media title this CI is from (mainly in the case of BL newspapers). The field is present only when a meaningful variant title is available. | string | No | No direct mapping recorded |
| `olr` | True if optical layout recognition was applied to the issue/bulletin this content item originates from. | boolean | Yes | No direct mapping recorded |
| `pb` | text offsets of physical paragraph breaks (relative to 'ft' field) | list of integer | No | No direct mapping recorded |
| `pp` | Array of physical page numbers spanned by the content item, based on the issue pagination as extracted from the OCR. | list of double; minimum items: 1 | No | No direct mapping recorded |
| `ppreb` | List of rebuilt pages | list of ImpressoRebuiltPage | No | No direct mapping recorded |
| `rb` | text offsets of page regions (relative to 'ft' field) | list of integer | No | No direct mapping recorded |
| `rc` | Radio channel, if applicable (st=='radio_broadcast') and is known. | string | No | No direct mapping recorded |
| `ro` | Reading order index of the content item, for the table of contents view on the interface. If not defined, the CI number (after 'i' in the ID) should be used. | integer | No | No direct mapping recorded |
| `rp` | Radio program, if applicable (st=='radio_broadcast') and is known. | string | No | No direct mapping recorded |
| `section_title` | A section title grouping this content item with others. | ImpressoContentSection | No | No direct mapping recorded |
| `sm` | The medium in which the source media this content item belongs to was originally produced. For printed documents, this relates to the physical paper support. | string; one of: ['print', 'typescript'] | No | No direct mapping recorded |
| `st` | The type of media source to which this content item belongs. Must be a value from the impresso-essentials.utils SourceType enum. | string; one of: ['newspaper', 'radio_broadcast', 'radio_magazine', 'radio_schedule', 'monograph', 'encyclopedia'] | No | No direct mapping recorded |
| `t` | Content-item title (deprecated). | string | No | No direct mapping recorded |
| `title` | Content-item title. | string | No | No direct mapping recorded |
| `tp` | content item type (e.g. 'ar' for article, 'ad' for advertisement) | string | Yes | No direct mapping recorded |
| `ts` | timestamp of creation of the JSON file (in '%Y-%m-%dT%H:%M:%SZ' format e.g. '2018-09-18T08:00:08Z') | string; pattern: ^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}Z$ | Yes | No direct mapping recorded |

Source: `linkml/schema/impresso_contentitem.yaml`.

### ImpressoContentSection

A section title grouping this content item with others.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `composing_ci_ids` | A section title grouping this content item with others.composing_ci_ids. | list of string | Yes | No direct mapping recorded |
| `section_id` | A section title grouping this content item with others.section_id. | string | Yes | No direct mapping recorded |
| `title_text` | A section title grouping this content item with others.title_text. | string | Yes | No direct mapping recorded |

Source: `linkml/schema/impresso_contentitem.yaml`.

### ImpressoRebuiltPage

The rebuilt tokens and region boxes for one physical page of this content item.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `id` | Page canonical ID | string; pattern: ^[A-Za-z][A-Za-z0-9_]*-\d{4}-\d{2}-\d{2}-[a-z]{1,2}-p[0-9]{4}$ | No | No direct mapping recorded |
| `n` | page number | integer | No | No direct mapping recorded |
| `r` | List of region coordinates. | integer | No | No direct mapping recorded |
| `t` | List of tokens | list of ImpressoRebuiltToken | No | No direct mapping recorded |

Source: `linkml/schema/impresso_contentitem.yaml`.

### ImpressoRebuiltToken

The rebuilt tokens and region boxes for one physical page of this content item.t[].

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `c` | Coordinates of token relative to page. | list of integer; minimum items: 4; maximum items: 4 | No | No direct mapping recorded |
| `l` | token length | integer | No | No direct mapping recorded |
| `s` | offset start (relative to ft field) | integer | No | No direct mapping recorded |

Source: `linkml/schema/impresso_contentitem.yaml`.

## Kept exchanges with models

### KeptAsking

A reference to a kept answer file or an identified input within an accumulated file. Model and prompt metadata can come from a companion trial setting or history; fields absent from storage are not invented. This is not a promise that one file is one paid call. Payloads retain their existing steps formats.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `answer_file` | The kept answer's file path relative to the steps repository. The path locates an existing payload; it is not that payload or a public download URI. | NonBlankText | Yes | No direct mapping recorded |
| `cost_usd` | The cost in US dollars where kept, including zero. It retains the stored file's accounting scope: English and Latin accumulate calls, and structure may include retries. Do not sum the same file's cost again for every input or interpret it as a measured per-call cost. Omit when unavailable. | NonNegativeNumber | No | No direct mapping recorded |
| `day` | An asking day where actually kept: English answered_on for the indexed input or the trial directory's day. Omit when unknown; a first committed day is not an observed asking day and must not be silently substituted. | ExchangeDay | No | No direct mapping recorded |
| `input_fingerprint` | An input fingerprint where kept: English pieces keys are xxh3_64 text digests; structure and joining request values are truncated SHA-256 fingerprints of whole requests. Structure trials also keep request and sent fingerprints with different scopes; an index must choose and document its input scope. Latin request is a prompt code, not an input fingerprint. Omit when no input fingerprint was kept, including trial rows. | ExchangeCode | No | No direct mapping recorded |
| `model` | The stored model selector, or the companion setting's model for trial rows. | NonBlankText | Yes | No direct mapping recorded |
| `prompt_code` | The associated PromptVersion.code, resolved by steps from the stored prompt code, companion setting or recovered history. English stores the code as prompt and Latin as request. Structure and joining request values include inputs; their association requires recovery, not an assumption that they hash only instructions. A recovered version may retain a whole-request code. | ExchangeCode | Yes | No direct mapping recorded |

Source: `linkml/schema/exchanges.yaml`.

### PromptVersion

One prompt version's metadata, kept beside its exact text and recovered answer shape. First and last refer to its presence in code history, not paid-call dates. A shape may be unrecoverable even when the prompt text and its history are known.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `asking` | The asking served by these instructions, such as find_items, read_latin, write_english or join_people. Trial variants are registered by steps; this field is not a new controlled vocabulary. | NonBlankText | Yes | No direct mapping recorded |
| `budget_usd` | The configured maximum budget in US dollars, separate from an answer's recorded cost. Zero is allowed; no undocumented upper bound is imposed. | NonNegativeNumber | Yes | No direct mapping recorded |
| `code` | The sixteen-character code naming this stored version and its directory. Some historical codes cover an expanded whole request rather than only instructions; the steps registry must establish the recipe and scope. | ExchangeCode | Yes | No direct mapping recorded |
| `effort` | The explicit effort setting when known; omit when no setting was supplied or recovered. Model-dependent effort values are not enumerated here. | NonBlankText | No | No direct mapping recorded |
| `first_commit` | The first steps commit known to contain this prompt version in code. | ExchangeCommit | Yes | No direct mapping recorded |
| `first_day` | The day of first_commit, as established by steps' history recovery. | ExchangeDay | Yes | No direct mapping recorded |
| `last_commit` | The last steps commit known to contain this prompt version in code, not necessarily the latest kept answer or the commit removing the version. | ExchangeCommit | Yes | No direct mapping recorded |
| `last_day` | The day of last_commit. Agreement with history and first_day ordering are checked in steps, not by this single-document shape. | ExchangeDay | Yes | No direct mapping recorded |
| `model` | The model selector used with this version. It is recorded configuration, not an assertion that two selectors denote the same model release. | NonBlankText | Yes | No direct mapping recorded |
| `shape_name` | The answer shape's name, qualified by its module when needed. Knowing this name does not imply that the exact schema bytes were recovered. | NonBlankText | Yes | No direct mapping recorded |
| `shape_recovered` | Whether the exact answer JSON Schema was recovered reproducibly and kept beside the prompt. False explicitly records the limit on answer validation; a shape name by itself is not recovery. | boolean | Yes | No direct mapping recorded |

Source: `linkml/schema/exchanges.yaml`.

## Current structured model answers

### FindItemsAnswer

The page's items in reading order, the headings over several items, the running head.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `headings` | The headings field in the Answer response. | list of FindItemsAnswerHeading | Yes | No direct mapping recorded |
| `items` | The items field in the Answer response. | list of FindItemsAnswerItem | Yes | No direct mapping recorded |
| `running_head` | The running_head field in the Answer response. | list of integer | Yes | No direct mapping recorded |

Source: `linkml/schema/answers.yaml`.

### FindItemsAnswerHeading

A heading over several items as the model gives it: its lines, and the items' numbers.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `lines` | The lines field in the AnswerHeading response. | list of integer | Yes | No direct mapping recorded |
| `over` | The over field in the AnswerHeading response. | list of integer | Yes | No direct mapping recorded |

Source: `linkml/schema/answers.yaml`.

### FindItemsAnswerItem

One item as the model gives it: its parts in order, its kind, language and headline.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `headline` | The headline field in the AnswerItem response. | list of integer | Yes | No direct mapping recorded |
| `kind` | The kind field in the AnswerItem response. | string; one of: ['article', 'advert', 'death notice'] | Yes | No direct mapping recorded |
| `language` | The language field in the AnswerItem response. | string; one of: ['yi', 'he', 'pl'] | Yes | No direct mapping recorded |
| `parts` | The parts field in the AnswerItem response. | list of integer | Yes | No direct mapping recorded |

Source: `linkml/schema/answers.yaml`.

### JoinPeopleAnswer

The groups of names that are one person; a name in no group is a person of its own.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `groups` | The groups field in the Answer response. | list of JoinPeopleGroup | Yes | No direct mapping recorded |

Source: `linkml/schema/answers.yaml`.

### JoinPeopleGroup

Names that are one person, and the name the person is given.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `certainty` | The certainty field in the Group response. | string; one of: ['certain', 'likely'] | Yes | No direct mapping recorded |
| `name` | The fullest English name the edition gives the person. | string | Yes | No direct mapping recorded |
| `names` | The numbers of the names that are one person. | list of integer | Yes | No direct mapping recorded |
| `why` | In a few words. | string | Yes | No direct mapping recorded |

Source: `linkml/schema/answers.yaml`.

### JudgeOpeningAnswer

The verdict on one opening: one for each of its sentences.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `sentences` | The sentences field in the Answer response. | list of JudgeOpeningSentenceVerdict | Yes | No direct mapping recorded |

Source: `linkml/schema/answers.yaml`.

### JudgeOpeningSentenceVerdict

Whether one sentence of the opening, by its number, is supported, and why.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `number` | The number field in the SentenceVerdict response. | integer | Yes | No direct mapping recorded |
| `supported` | The supported field in the SentenceVerdict response. | boolean | Yes | No direct mapping recorded |
| `why` | One short sentence. | string | Yes | No direct mapping recorded |

Source: `linkml/schema/answers.yaml`.

### QuoteEnglishAnswer

The answer about a batch of quotations: every quotation it was sent, by its number.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `quotations` | The quotations field in the Answer response. | list of QuoteEnglishQuotedEnglish | Yes | No direct mapping recorded |

Source: `linkml/schema/answers.yaml`.

### QuoteEnglishQuotedEnglish

One quotation's English, with the number it was sent under.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `english` | The english field in the QuotedEnglish response. | string | Yes | No direct mapping recorded |
| `number` | The number field in the QuotedEnglish response. | integer | Yes | No direct mapping recorded |

Source: `linkml/schema/answers.yaml`.

### ReadLatinAnswer

The model's answer to one message: a line for each picture, empty where it saw no text.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `lines` | The lines field in the Answer response. | list of ReadLatinLine | Yes | No direct mapping recorded |

Source: `linkml/schema/answers.yaml`.

### ReadLatinLine

One picture as the model answers for it: the picture's number and the text printed in it.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `picture` | The picture field in the Line response. | integer | Yes | No direct mapping recorded |
| `text` | The text field in the Line response. | string | Yes | No direct mapping recorded |

Source: `linkml/schema/answers.yaml`.

### WriteEnglishAnswer

The answer about one page: every piece it was sent, by its number.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `pieces` | The pieces field in the Answer response. | list of WriteEnglishAnsweredPiece | Yes | No direct mapping recorded |

Source: `linkml/schema/answers.yaml`.

### WriteEnglishAnsweredPiece

A piece of the answer, with the number it was sent under.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `category` | The category field in the AnsweredPiece response. | string | Yes | No direct mapping recorded |
| `doubts` | The doubts field in the AnsweredPiece response. | list of WriteEnglishDoubt | Yes | No direct mapping recorded |
| `english` | The english field in the AnsweredPiece response. | string | Yes | No direct mapping recorded |
| `kind` | The kind field in the AnsweredPiece response. | string; one of: ['article', 'notice', 'ad', 'congratulation', 'obituary', 'other'] | Yes | No direct mapping recorded |
| `life_event` | The life_event field in the AnsweredPiece response. | WriteEnglishLifeEvent | Yes | No direct mapping recorded |
| `number` | The number field in the AnsweredPiece response. | integer | Yes | No direct mapping recorded |
| `organizations` | The organizations field in the AnsweredPiece response. | list of WriteEnglishOrganization | Yes | No direct mapping recorded |
| `people` | The people field in the AnsweredPiece response. | list of WriteEnglishPerson | Yes | No direct mapping recorded |
| `places` | The places field in the AnsweredPiece response. | list of WriteEnglishPlace | Yes | No direct mapping recorded |
| `title` | The title field in the AnsweredPiece response. | string | Yes | No direct mapping recorded |

Source: `linkml/schema/answers.yaml`.

### WriteEnglishDoubt

A word or short phrase the model believes the machine misread.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `likely` | The likely field in the Doubt response. | string | Yes | No direct mapping recorded |
| `printed` | The printed field in the Doubt response. | string | Yes | No direct mapping recorded |
| `why` | The why field in the Doubt response. | string | Yes | No direct mapping recorded |

Source: `linkml/schema/answers.yaml`.

### WriteEnglishLifeEvent

The one family event a piece announces, greets or mourns.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `date_gregorian` | YYYY-MM-DD, only as printed. | string | Yes | No direct mapping recorded |
| `date_hebrew` | The date_hebrew field in the LifeEvent response. | string | Yes | No direct mapping recorded |
| `kind` | The kind field in the LifeEvent response. | string; one of: ['wedding', 'birth', 'death', 'bar_mitzvah', 'celebration', 'other'] | Yes | No direct mapping recorded |
| `name` | A short English name for the event. | string | Yes | No direct mapping recorded |
| `principals` | Their English names as in people. | list of string | Yes | No direct mapping recorded |

Source: `linkml/schema/answers.yaml`.

### WriteEnglishOrganization

An organisation, institution or named business a piece names.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `kind` | In a word or two: school, bank, party, society, shop. | string | Yes | No direct mapping recorded |
| `name` | In English. | string | Yes | No direct mapping recorded |
| `printed` | As in the text. | string | Yes | No direct mapping recorded |

Source: `linkml/schema/answers.yaml`.

### WriteEnglishPerson

A person a piece names.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `died` | True only if the piece says the person has died. | boolean | Yes | No direct mapping recorded |
| `gender` | The gender field in the Person response. | string; one of: ['male', 'female', 'unknown'] | Yes | No direct mapping recorded |
| `lives_in` | The town the piece says the person lives in. | string | Yes | No direct mapping recorded |
| `minor` | True only if the piece shows the person was a child. | boolean | Yes | No direct mapping recorded |
| `name` | In English, as the instructions say. | string | Yes | No direct mapping recorded |
| `printed` | As in the text. | string | Yes | No direct mapping recorded |
| `role` | What the person is in this piece, in a few words. | string | Yes | No direct mapping recorded |

Source: `linkml/schema/answers.yaml`.

### WriteEnglishPlace

A place a piece names.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `kind` | The kind field in the Place response. | string; one of: ['city', 'town', 'village', 'shtetl', 'street', 'address', 'landmark', 'country', 'region', 'district'] | Yes | No direct mapping recorded |
| `name` | Its usual English name. | string | Yes | No direct mapping recorded |
| `printed` | As in the text. | string | Yes | No direct mapping recorded |

Source: `linkml/schema/answers.yaml`.

### WriteOpeningAnswer

The opening of one piece: its sentences, in order.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `sentences` | The sentences field in the Answer response. | list of WriteOpeningOpeningSentence | Yes | No direct mapping recorded |

Source: `linkml/schema/answers.yaml`.

### WriteOpeningOpeningSentence

One sentence of the opening, with the exact words of the English it rests on.

Meaning: No direct mapping recorded.

| Field | What it holds | Value | Required | Standard mapping |
| --- | --- | --- | --- | --- |
| `quotes` | The passages of the English the sentence rests on, each copied exactly. | list of string | Yes | No direct mapping recorded |
| `text` | The sentence, as the reader will read it. | string | Yes | No direct mapping recorded |

Source: `linkml/schema/answers.yaml`.

## Types and vocabularies

### HostName

A lowercase internet host name with at least one dot, such as collections.yadvashem.org.

string; pattern: ^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$

### IsoDay

A calendar day written YYYY-MM-DD, such as 1938-12-16.

string; pattern: ^\d{4}-\d{2}-\d{2}$

### IsoYearMonthOrDay

A year, a month or a day, as far as it is known: YYYY, YYYY-MM or YYYY-MM-DD.

string; pattern: ^\d{4}(-\d{2}(-\d{2})?)?$

### LanguageTag

A BCP 47 language tag, by the pattern in vocabulary/citation-requirements.json.

string; pattern: ^(?:[A-Za-z]{2,3}(?:-[A-Za-z]{3}){0,3}(?:-[A-Za-z]{4})?(?:-(?:[A-Za-z]{2}\|[0-9]{3}))?(?:-(?:[A-Za-z0-9]{5,8}\|[0-9][A-Za-z0-9]{3}))*(?:-[0-9A-WY-Za-wy-z](?:-[A-Za-z0-9]{2,8})+)*(?:-[xX](?:-[A-Za-z0-9]{1,8})+)?\|[A-Za-z]{4,8}(?:-[A-Za-z]{4})?(?:-(?:[A-Za-z]{2}\|[0-9]{3}))?(?:-(?:[A-Za-z0-9]{5,8}\|[0-9][A-Za-z0-9]{3}))*(?:-[0-9A-WY-Za-wy-z](?:-[A-Za-z0-9]{2,8})+)*(?:-[xX](?:-[A-Za-z0-9]{1,8})+)?\|[xX](?:-[A-Za-z0-9]{1,8})+\|[eE][nN]-[gG][bB]-[oO][eE][dD]\|[iI]-(?:[aA][mM][iI]\|[bB][nN][nN]\|[dD][eE][fF][aA][uU][lL][tT]\|[eE][nN][oO][cC][hH][iI][aA][nN]\|[hH][aA][kK]\|[kK][lL][iI][nN][gG][oO][nN]\|[lL][uU][xX]\|[mM][iI][nN][gG][oO]\|[nN][aA][vV][aA][jJ][oO]\|[pP][wW][nN]\|[tT][aA][oO]\|[tT][aA][yY]\|[tT][sS][uU])\|[sS][gG][nN]-(?:[bB][eE]-[fF][rR]\|[bB][eE]-[nN][lL]\|[cC][hH]-[dD][eE])\|[aA][rR][tT]-[lL][oO][jJ][bB][aA][nN]\|[cC][eE][lL]-[gG][aA][uU][lL][iI][sS][hH]\|[nN][oO]-[bB][oO][kK]\|[nN][oO]-[nN][yY][nN]\|[zZ][hH]-[gG][uU][oO][yY][uU]\|[zZ][hH]-[hH][aA][kK][kK][aA]\|[zZ][hH]-[mM][iI][nN]\|[zZ][hH]-[mM][iI][nN]-[nN][aA][nN]\|[zZ][hH]-[xX][iI][aA][nN][gG])$

### NonBlankText

Text with at least one character that is not white space.

string; pattern: \S

### NonNegativeInteger

A whole number from 0 to 9007199254740991, the largest integer JavaScript holds exactly. As the range of a multivalued slot it bounds each item, not the list.

integer; minimum: 0; maximum: 9007199254740991

### NonNegativeNumber

A number at least 0, such as each of the four numbers of a box on a page picture; the shapes bound the box's width and height above 0, which known-looser.yaml records.

float; minimum: 0

### PositiveInteger

A whole number from 1 to 9007199254740991; the shapes say above 0, which for a whole number is the same.

integer; minimum: 1; maximum: 9007199254740991

### ScriptCode

A four-letter ISO 15924 script code, such as Hebr or Latn.

string; pattern: ^[A-Za-z]{4}$

### Sha256Hex

A SHA-256 digest: exactly 64 lowercase hexadecimal digits and nothing after them. Some shapes write the pattern without its last part and add a length of 64, which says the same; LinkML has no length of a string, hence the last part.

string; pattern: ^[0-9a-f]{64}$(?![\s\S])

### SimpleLanguageTag

A language tag in its simple form, letters then hyphenated parts, such as yi or yi-Latn.

string; pattern: ^[A-Za-z]{2,8}(-[A-Za-z0-9]{1,8})*$

### CitationRemarkKinds

Citation remark kinds: the values of citation_remark_kinds in vocabulary/sourced-entities.json, version 1.3.0.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `private_source_remark` | Private citation remark about the record giver; never published. | pc:citation_remark_kinds_private_source_remark (meaning) |

### ClaimStatus

Claim status: the values of claim_status in vocabulary/sourced-entities.json, version 1.3.0.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `proposed` | An assertion put forward and not yet accepted, disputed or rejected; never published. | pc:claim_status_proposed (meaning) |
| `accepted` | An assertion retained as accepted; this alone does not authorize publication. | pc:claim_status_accepted (meaning) |
| `disputed` | An assertion retained with an unresolved challenge. | pc:claim_status_disputed (meaning) |
| `rejected` | An assertion retained as rejected so it is not silently reintroduced. | pc:claim_status_rejected (meaning) |

### CompatibilityEventTypes

Compatibility event types: the values of compatibility_event_types in vocabulary/sourced-entities.json, version 1.3.0.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `wedding` | Compatibility value wedding: preserved unchanged from production event types. | pc:event_types_wedding (meaning) |
| `birth` | Compatibility value birth: preserved unchanged from production event types. | pc:event_types_birth (meaning) |
| `death` | Compatibility value death: preserved unchanged from production event types. | pc:event_types_death (meaning) |
| `bar_mitzvah` | Compatibility value bar_mitzvah: preserved unchanged from production event types. | pc:event_types_bar_mitzvah (meaning) |
| `celebration` | Compatibility value celebration: preserved unchanged from production event types. | pc:event_types_celebration (meaning) |
| `community_event` | Compatibility value community_event: preserved unchanged from production event types. | pc:event_types_community_event (meaning) |
| `holocaust_event` | Compatibility value holocaust_event: preserved unchanged from production event types. | pc:event_types_holocaust_event (meaning) |
| `other` | Compatibility value other: preserved unchanged from production event types. | pc:event_types_other (meaning) |

### Confidence

Confidence: the values of confidence in vocabulary/sourced-entities.json, version 1.3.0.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `confirmed` | The cited evidence directly supports the assertion at the confirmed level; separate from identity confidence and editorial approval. | pc:confidence_confirmed (meaning) |
| `probable` | The evidence supports the assertion with remaining uncertainty. | pc:confidence_probable (meaning) |
| `possible` | The evidence permits the assertion but does not establish it as probable. | pc:confidence_possible (meaning) |

### ContentItemSubtypes

Content item subtypes: the values of content_item_subtypes in vocabulary/site-content.json, version 1.4.0.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `wedding_greeting` | A greeting to a couple on their wedding. | pc:subtype_wedding_greeting (meaning) |
| `engagement_greeting` | A greeting on an engagement. | pc:subtype_engagement_greeting (meaning) |
| `birth_greeting` | A greeting on the birth of a child. | pc:subtype_birth_greeting (meaning) |
| `bar_mitzvah_greeting` | A greeting on a bar mitzvah. | pc:subtype_bar_mitzvah_greeting (meaning) |
| `new_year_greeting` | A greeting for the New Year. | pc:subtype_new_year_greeting (meaning) |
| `departure_greeting` | Good wishes on departure or settlement elsewhere. | pc:subtype_departure_greeting (meaning) |
| `greeting` | A greeting whose occasion is not specified by a narrower form. | pc:subtype_greeting (meaning) |
| `thanks` | A public expression of thanks or acknowledgement. | pc:subtype_thanks (meaning) |
| `meeting_notice` | A notice inviting people to a meeting. | pc:subtype_meeting_notice (meaning) |
| `announcement` | A public announcement without a narrower established form. | pc:subtype_announcement (meaning) |
| `appeal` | A public request for support, contributions or participation. | pc:subtype_appeal (meaning) |
| `commercial_advertisement` | An advertisement for goods, services or premises. | pc:subtype_commercial_advertisement (meaning) |
| `condolence` | An expression of sympathy to mourners. | pc:subtype_condolence (meaning) |
| `memorial_notice` | A notice commemorating someone who has died. | pc:subtype_memorial_notice (meaning) |
| `death_announcement` | An announcement of a death or funeral. | pc:subtype_death_announcement (meaning) |
| `editorial` | An editorial statement by the newspaper. | pc:subtype_editorial (meaning) |
| `opinion` | An argument or commentary expressing a view. | pc:subtype_opinion (meaning) |
| `letter` | A letter printed for readers, including letters to the editor. | pc:subtype_letter (meaning) |
| `poem` | A composition in verse. | pc:subtype_poem (meaning) |
| `sketch` | A short literary sketch. | pc:subtype_sketch (meaning) |
| `humour` | A joke or short humorous composition. | pc:subtype_humour (meaning) |
| `masthead` | The paper's own name-plate at the head of an issue or a page: its title, number, date, price, subscription and address lines. | pc:subtype_masthead (meaning) |
| `imprint` | The printer's and publisher's line, usually at the foot of the last page: editor, publisher, composing room and press. | pc:subtype_imprint (meaning) |
| `fiction` | An invented story told in prose: a tale, a fable, or an instalment of a serial story. | pc:subtype_fiction (meaning) |

### ContentUnitRoles

Content unit roles: the values of content_unit_roles in vocabulary/sourced-entities.json, version 1.3.0.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `primary_announcement` | Compatibility value primary_announcement: preserved unchanged from production content unit roles. | pc:content_unit_roles_primary_announcement (meaning) |
| `congratulation` | Compatibility value congratulation: preserved unchanged from production content unit roles. | pc:content_unit_roles_congratulation (meaning) |
| `condolence` | A notice of sympathy sent to the mourners by friends or a society; a response to a death as a congratulation is to a wedding or birth. | pc:content_unit_roles_condolence (meaning) |
| `mention` | Compatibility value mention: preserved unchanged from production content unit roles. | pc:content_unit_roles_mention (meaning) |
| `advertisement` | Compatibility value advertisement: preserved unchanged from production content unit roles. | pc:content_unit_roles_advertisement (meaning) |

### EventParts

Event parts: the values of event_parts in vocabulary/sourced-entities.json, version 1.3.0.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `baby` | The baby at a birth. | pc:part_baby (meaning) |
| `parent` | The parent at a birth. | pc:part_parent (meaning) |
| `bride` | The bride at an engagement or a wedding. | pc:part_bride (meaning) |
| `groom` | The groom at an engagement or a wedding. | pc:part_groom (meaning) |
| `boy` | The boy at his bar mitzvah. | pc:part_boy (meaning) |
| `deceased` | The person who died, at a death. | pc:part_deceased (meaning) |
| `remembered` | The person remembered, at a memorial. | pc:part_remembered (meaning) |

### EventTypes

Event types: the values of event_types in vocabulary/sourced-entities.json, version 1.3.0.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `engagement` | An engagement event; participation uses event_participation with a mention role. | pc:event_types_engagement (meaning) |
| `wedding` | Compatibility value wedding: preserved unchanged from production event types. | pc:event_types_wedding (meaning) |
| `birth` | Compatibility value birth: preserved unchanged from production event types. | pc:event_types_birth (meaning) |
| `death` | Compatibility value death: preserved unchanged from production event types. | pc:event_types_death (meaning) |
| `bar_mitzvah` | Compatibility value bar_mitzvah: preserved unchanged from production event types. | pc:event_types_bar_mitzvah (meaning) |
| `celebration` | Compatibility value celebration: preserved unchanged from production event types. | pc:event_types_celebration (meaning) |
| `community_event` | Compatibility value community_event: preserved unchanged from production event types. | pc:event_types_community_event (meaning) |
| `holocaust_event` | Compatibility value holocaust_event: preserved unchanged from production event types. | pc:event_types_holocaust_event (meaning) |
| `other` | Compatibility value other: preserved unchanged from production event types. | pc:event_types_other (meaning) |
| `memorial` | One commemoration of a deceased person, including annual and 30-day memorials. A remembrance is never the death itself. | pc:site_event_memorial (meaning) |

### ExternalSourceTypes

External source types: the values of external_source_types in vocabulary/sourced-entities.json, version 1.3.0.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `arolsen_archives` | International Center on Nazi Persecution. Contains records of Holocaust victims. | pc:external_source_types_arolsen_archives (meaning) |
| `familysearch` | Genealogical records including Polish vital records. | pc:external_source_types_familysearch (meaning) |
| `findagrave` | Cemetery and burial records. | pc:external_source_types_findagrave (meaning) |
| `geni` | Collaborative family tree platform. | pc:external_source_types_geni (meaning) |
| `jewishgen` | Jewish genealogical research. Contains Yizkor books, vital records, and community data. | pc:external_source_types_jewishgen (meaning) |
| `jri_poland` | Jewish Records Indexing - Poland. Contains indexed vital records. | pc:external_source_types_jri_poland (meaning) |
| `wikipedia` | General reference for locations and events. | pc:external_source_types_wikipedia (meaning) |
| `yad_vashem` | World Holocaust Remembrance Center. Contains Pages of Testimony and victim database. | pc:external_source_types_yad_vashem (meaning) |

### FactTypes

Fact types: the values of fact_types in vocabulary/sourced-entities.json, version 1.3.0.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `birth` | A sourced birth date; a birth place uses rico:hasBirthPlace independently, including when no date is known. | rico:hasBirthDate (meaning) |
| `death` | A sourced death date; a death place uses rico:hasDeathPlace independently, including when no date is known. | rico:hasDeathDate (meaning) |
| `residence` | Residence in a place at a specified time. | rico:hasOrHadLocation (meaning) |
| `occupation` | An occupation, optionally bounded in time. | rico:hasOrHadOccupationOfType (meaning) |
| `office` | Holding a Position at a time; person occupiesOrOccupied the position, qualified through PositionHoldingRelation. | rico:occupiesOrOccupied (meaning); via rico:PositionHoldingRelation |
| `membership` | A person isOrWasMemberOf a group, inverse of group hasOrHadMember, qualified through MembershipRelation. | rico:isOrWasMemberOf (meaning); via rico:MembershipRelation |
| `education` | School attendance or education at a specified time. | pc:fact_types_education (meaning) |
| `emigration` | A dated departure to live elsewhere; establishes neither death nor survival. | pc:fact_types_emigration (meaning) |
| `survival` | Evidence that a person was alive at a specified time. | pc:fact_types_survival (meaning) |
| `parenthood` | Parenthood of an unnamed child without inventing a person node; claims naming a relative use kinship, and links between identified people use relationships. Deprecated in 1.2.0: represent the child as a person and link each parent by parent_of. | pc:fact_types_parenthood (meaning) |
| `ghetto_role` | A sourced ghetto activity not expressible as membership or office; use membership or office whenever those fit. | pc:fact_types_ghetto_role (meaning) |
| `partisan_service` | A sourced partisan activity beyond membership or office; use membership or office whenever those fit. | pc:fact_types_partisan_service (meaning) |
| `deportation` | A sourced forced removal at a date and place; event participation may link its event. | pc:fact_types_deportation (meaning) |
| `burial` | A sourced interment, optionally dated and placed; distinct from death. | pc:fact_types_burial (meaning) |
| `commemoration` | A sourced act of remembrance; event participation may link its event. | pc:fact_types_commemoration (meaning) |
| `event_participation` | Taking part in an event with an explicit mention role; weddings are events, not marriage facts. | rico:isOrWasParticipantIn (meaning) |
| `other` | An assertion awaiting an owner-approved type; requires a nonempty proposed_type. | pc:fact_types_other (meaning) |
| `kinship` | A source's statement that the person is related, in a stated way, to a named person who need not be identified | rico:hasFamilyAssociationWith (meaning); via rico:FamilyRelation |

### FateOutcomes

Fate outcomes: the values of fate_outcomes in vocabulary/sourced-entities.json, version 1.3.0.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `unknown` | Compatibility value unknown: preserved unchanged from production fate outcomes. | pc:fate_outcomes_unknown (meaning) |
| `perished` | Compatibility value perished: preserved unchanged from production fate outcomes. How sure the conclusion is lives in the fate's separate confidence; the site's legacy likely_* values are derived from outcome plus confidence. | pc:fate_outcomes_perished (meaning) |
| `survived` | Compatibility value survived: preserved unchanged from production fate outcomes. How sure the conclusion is lives in the fate's separate confidence; the site's legacy likely_* values are derived from outcome plus confidence. | pc:fate_outcomes_survived (meaning) |
| `died_before` | Compatibility value died_before: preserved unchanged from production fate outcomes. | pc:fate_outcomes_died_before (meaning) |
| `not_applicable` | Compatibility value not_applicable: preserved unchanged from production fate outcomes. | pc:fate_outcomes_not_applicable (meaning) |

### Gender

Gender: the values of gender in vocabulary/sourced-entities.json, version 1.3.0.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `male` | Compatibility value male: preserved unchanged from production gender. | pc:gender_male (meaning) |
| `female` | Compatibility value female: preserved unchanged from production gender. | pc:gender_female (meaning) |
| `unknown` | Compatibility value unknown: preserved unchanged from production gender. | pc:gender_unknown (meaning) |

### HolocaustFateTypes

Holocaust fate types: the values of holocaust_fate_types in vocabulary/sourced-entities.json, version 1.3.0.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `unknown` | Fate during Holocaust is not known | pc:holocaust_fate_types_unknown (meaning) |
| `perished` | Confirmed killed during Holocaust | pc:holocaust_fate_types_perished (meaning) |
| `likely_perished` | Living in area that was later destroyed, presumed perished | pc:holocaust_fate_types_likely_perished (meaning) |
| `survived` | Confirmed survived the Holocaust | pc:holocaust_fate_types_survived (meaning) |
| `likely_survived` | Living outside Nazi-occupied areas at time of publication | pc:holocaust_fate_types_likely_survived (meaning) |
| `died_before` | Died before the Holocaust began | pc:holocaust_fate_types_died_before (meaning) |
| `not_applicable` | Non-Jewish individual | pc:holocaust_fate_types_not_applicable (meaning) |

### IdentifierTypes

Identifier types approved in ADR 0001 and linked-data ticket 03.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `old_identifier` | A merged identifier retained permanently on the surviving record, with the registered merge source, reading day and attribution. It redirects to the surviving id and is never reused. | pc:old_identifier (meaning) |

### ImpressoTypes

Impresso types: the content-item types of Impresso as vocabulary/site-content.json, version 1.4.0, lists them in impresso_types. Impresso defines them in a JSON Schema, not an ontology, so they carry no meaning here.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `article` | The Impresso type article. | No direct mapping recorded |
| `ad` | The Impresso type ad. | No direct mapping recorded |
| `image` | The Impresso type image. | No direct mapping recorded |
| `table` | The Impresso type table. | No direct mapping recorded |
| `death_notice` | The Impresso type death_notice. | No direct mapping recorded |
| `weather` | The Impresso type weather. | No direct mapping recorded |
| `page` | The Impresso type page. | No direct mapping recorded |
| `radio_bulletin` | The Impresso type radio_bulletin. | No direct mapping recorded |
| `radio_broadcast_episode` | The Impresso type radio_broadcast_episode. | No direct mapping recorded |
| `chronicle` | The Impresso type chronicle. | No direct mapping recorded |
| `chapter` | The Impresso type chapter. | No direct mapping recorded |
| `discussion` | The Impresso type discussion. | No direct mapping recorded |
| `entertainment` | The Impresso type entertainment. | No direct mapping recorded |

### LifeEventTypes

Life event types: the values of life_event_types in vocabulary/sourced-entities.json, version 1.3.0.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `wedding` | Compatibility value wedding: preserved unchanged from production life event types. | pc:life_event_types_wedding (meaning) |
| `birth` | Compatibility value birth: preserved unchanged from production life event types. | pc:life_event_types_birth (meaning) |
| `death` | Compatibility value death: preserved unchanged from production life event types. | pc:life_event_types_death (meaning) |
| `bar_mitzvah` | Compatibility value bar_mitzvah: preserved unchanged from production life event types. | pc:life_event_types_bar_mitzvah (meaning) |
| `celebration` | Compatibility value celebration: preserved unchanged from production life event types. | pc:life_event_types_celebration (meaning) |
| `community_event` | Compatibility value community_event: preserved unchanged from production life event types. | pc:life_event_types_community_event (meaning) |
| `other` | Compatibility value other: preserved unchanged from production life event types. | pc:life_event_types_other (meaning) |

### LocationTypes

Location types: the values of location_types in vocabulary/sourced-entities.json, version 1.3.0.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `city` | Compatibility value city: preserved unchanged from production location types. | ehri:City (meaning) |
| `town` | Compatibility value town: preserved unchanged from production location types. | pc:location_types_town (meaning) |
| `village` | Compatibility value village: preserved unchanged from production location types. | pc:location_types_village (meaning) |
| `shtetl` | Compatibility value shtetl: preserved unchanged from production location types. | pc:location_types_shtetl (meaning) |
| `street` | Compatibility value street: preserved unchanged from production location types. | pc:location_types_street (meaning) |
| `address` | Compatibility value address: preserved unchanged from production location types. | pc:location_types_address (meaning) |
| `landmark` | Compatibility value landmark: preserved unchanged from production location types. | pc:location_types_landmark (meaning) |
| `country` | Compatibility value country: preserved unchanged from production location types. | ehri:Country (meaning) |
| `region` | Compatibility value region: preserved unchanged from production location types. | ehri:Region (meaning) |
| `district` | Compatibility value district: preserved unchanged from production location types. | pc:location_types_district (meaning) |
| `ghetto` | Compatibility value ghetto: preserved unchanged from production location types. | pc:location_types_ghetto (meaning) |
| `camp` | Compatibility value camp: preserved unchanged from production location types. | pc:location_types_camp (meaning) |
| `massacre_site` | Compatibility value massacre_site: preserved unchanged from production location types. | pc:location_types_massacre_site (meaning) |
| `deportation_point` | Compatibility value deportation_point: preserved unchanged from production location types. | pc:location_types_deportation_point (meaning) |
| `forest` | Compatibility value forest: preserved unchanged from production location types. | pc:location_types_forest (meaning) |

### MentionRoles

Mention roles: the values of mention_roles in vocabulary/sourced-entities.json, version 1.3.0.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `subject` | The person whom the source passage concerns. | pc:mention_roles_subject (meaning) |
| `deceased` | The person whose death the passage concerns; a mention role alone is not death evidence. | pc:mention_roles_deceased (meaning) |
| `honoree` | The person being honored or congratulated. | pc:mention_roles_honoree (meaning) |
| `signer` | A person signing the item. | pc:mention_roles_signer (meaning) |
| `mourner` | A person identified as mourning. | pc:mention_roles_mourner (meaning) |
| `advertiser` | A person placing or represented by an advertisement. | pc:mention_roles_advertiser (meaning) |
| `author` | The author identified by a byline or attribution. | pc:mention_roles_author (meaning) |
| `office_holder` | A person named in an official capacity; an office fact requires its own evidence. | pc:mention_roles_office_holder (meaning) |
| `donor` | A person identified as a donor. | pc:mention_roles_donor (meaning) |
| `named` | A person named without a more specific established role. | pc:mention_roles_named (meaning) |
| `betrothed` | A person identified as engaged to marry. | pc:mention_roles_betrothed (meaning) |
| `parent` | A participant identified as a parent; a named parent-child link belongs in relationships. | pc:mention_roles_parent (meaning) |

### NameKinds

Name kinds: the values of name_kinds in vocabulary/sourced-entities.json, version 1.3.0.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `printed` | A name exactly as printed in a source. | pc:name_kinds_printed (meaning) |
| `birth` | A name used at birth, including a maiden name. | pc:name_kinds_birth (meaning) |
| `married` | A name used following marriage. | pc:name_kinds_married (meaning) |
| `later` | A name used later in life, without assuming the reason for its adoption. | pc:name_kinds_later (meaning) |
| `nickname` | A familiar or informal name. | pc:name_kinds_nickname (meaning) |
| `alias` | An alternative assumed name. | pc:name_kinds_alias (meaning) |
| `religious` | A name used in religious life. | pc:name_kinds_religious (meaning) |
| `spelling` | An alternative spelling of a name, without asserting a different identity. | pc:name_kinds_spelling (meaning) |
| `supplied` | An attributed description used to name a person whom the source does not name. | pc:site_name_supplied (meaning) |

### ReadingStatusValue

Reading states: the values of a content item's reading_status, from vocabulary/reading-status.json, whose entry reading_status describes the field: Optional per-field reading provenance. Null is unrecorded. A session check may cover particular words only.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `machine` | A machine reading without a recorded qualifying check. | pc:site_reading_machine (meaning) |
| `session_checked` | An AI session checked or corrected the field, possibly particular words only. | pc:site_reading_session_checked (meaning) |
| `person_corrected` | A recorded human author corrected the field; AI drafts and approvals alone do not qualify. | pc:site_reading_person_corrected (meaning) |

### RelationshipTypes

Relationship types: the values of relationship_types in vocabulary/sourced-entities.json, version 1.3.0.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `child_in_law` | The subject is child in law of the related person; direction is subject to related person. The specific relationship is retained by this vocabulary ID even when RiC-O provides only a broader association. | rico:hasFamilyAssociationWith (meaning); via rico:FamilyRelation |
| `child_of` | The subject is child of of the related person; direction is subject to related person. The specific relationship is retained by this vocabulary ID even when RiC-O provides only a broader association. | rico:isChildOf (meaning); via rico:ChildRelation |
| `colleague` | The subject is colleague of the related person; direction is subject to related person. The specific relationship is retained by this vocabulary ID even when RiC-O provides only a broader association. | rico:isAgentAssociatedWithAgent (meaning); via rico:AgentToAgentRelation |
| `cousin` | The subject is cousin of the related person; direction is subject to related person. The specific relationship is retained by this vocabulary ID even when RiC-O provides only a broader association. | rico:hasFamilyAssociationWith (meaning); via rico:FamilyRelation |
| `family_member` | The subject is family member of the related person; direction is subject to related person. The specific relationship is retained by this vocabulary ID even when RiC-O provides only a broader association. | rico:hasFamilyAssociationWith (meaning); via rico:FamilyRelation |
| `friend` | The subject is friend of the related person; direction is subject to related person. The specific relationship is retained by this vocabulary ID even when RiC-O provides only a broader association. | rico:isAgentAssociatedWithAgent (meaning); via rico:AgentToAgentRelation |
| `grandchild_of` | The subject is grandchild of the related person; direction is descendant to ascendant. The vocabulary ID retains the exact generation; RiC-O DescendanceRelation covers descent across any number of intermediate persons. | rico:hasAncestor (meaning); via rico:DescendanceRelation |
| `grandparent_of` | The subject is grandparent of the related person; direction is ascendant to descendant. The vocabulary ID retains the exact generation; RiC-O DescendanceRelation covers descent across any number of intermediate persons. | rico:hasDescendant (meaning); via rico:DescendanceRelation |
| `in_law` | The subject is in law of the related person; direction is subject to related person. The specific relationship is retained by this vocabulary ID even when RiC-O provides only a broader association. | rico:hasFamilyAssociationWith (meaning); via rico:FamilyRelation |
| `nephew_niece_of` | The subject is nephew niece of of the related person; direction is subject to related person. The specific relationship is retained by this vocabulary ID even when RiC-O provides only a broader association. | rico:hasFamilyAssociationWith (meaning); via rico:FamilyRelation |
| `parent_in_law` | The subject is parent in law of the related person; direction is subject to related person. The specific relationship is retained by this vocabulary ID even when RiC-O provides only a broader association. | rico:hasFamilyAssociationWith (meaning); via rico:FamilyRelation |
| `parent_of` | The subject is parent of of the related person; direction is subject to related person. The specific relationship is retained by this vocabulary ID even when RiC-O provides only a broader association. | rico:hasChild (meaning); via rico:ChildRelation |
| `sibling` | The subject is sibling of the related person; direction is subject to related person. The specific relationship is retained by this vocabulary ID even when RiC-O provides only a broader association. | rico:hasSibling (meaning); via rico:SiblingRelation |
| `sibling_in_law` | The subject is sibling in law of the related person; direction is subject to related person. The specific relationship is retained by this vocabulary ID even when RiC-O provides only a broader association. | rico:hasFamilyAssociationWith (meaning); via rico:FamilyRelation |
| `spouse` | The subject is spouse of the related person; direction is subject to related person. The specific relationship is retained by this vocabulary ID even when RiC-O provides only a broader association. | rico:hasOrHadSpouse (meaning); via rico:SpouseRelation |
| `student_of` | The subject is student of of the related person; direction is subject to related person. The specific relationship is retained by this vocabulary ID even when RiC-O provides only a broader association. | rico:hasOrHadTeacher (meaning); via rico:TeachingRelation |
| `teacher_of` | The subject is teacher of of the related person; direction is subject to related person. The specific relationship is retained by this vocabulary ID even when RiC-O provides only a broader association. | rico:hasOrHadStudent (meaning); via rico:TeachingRelation |
| `uncle_aunt_of` | The subject is uncle aunt of of the related person; direction is subject to related person. The specific relationship is retained by this vocabulary ID even when RiC-O provides only a broader association. | rico:hasFamilyAssociationWith (meaning); via rico:FamilyRelation |
| `great_grandparent_of` | The subject is great-grandparent of the related person; direction is ascendant to descendant. The vocabulary ID retains the exact generation; RiC-O DescendanceRelation covers descent across any number of intermediate persons. | rico:hasDescendant (meaning); via rico:DescendanceRelation |
| `great_grandchild_of` | The subject is great-grandchild of the related person; direction is descendant to ascendant. The vocabulary ID retains the exact generation; RiC-O DescendanceRelation covers descent across any number of intermediate persons. | rico:hasAncestor (meaning); via rico:DescendanceRelation |

### ReviewStates

Review states: the values of review_states in vocabulary/sourced-entities.json, version 1.3.0.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `pending` | Awaiting human editorial approval. | pc:review_states_pending (meaning) |
| `approved` | Human editorial review has approved the item; publication remains subject to downstream privacy rules. | pc:review_states_approved (meaning) |

### SourceKinds

Source kinds: the values of source_kinds in vocabulary/sourced-entities.json, version 1.3.0.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `archive_database` | Archive database source kinds category. | pc:source_kinds_archive_database (meaning) |
| `book` | Book source kinds category. | pc:source_kinds_book (meaning) |
| `memorial_book` | Memorial book source kinds category. | pc:source_kinds_memorial_book (meaning) |
| `oral_history` | Oral history source kinds category. | pc:source_kinds_oral_history (meaning) |
| `memoir` | Memoir source kinds category. | pc:source_kinds_memoir (meaning) |
| `photograph` | Photograph source kinds category. | pc:source_kinds_photograph (meaning) |
| `press` | Press source kinds category. | pc:source_kinds_press (meaning) |
| `family_document` | Family document source kinds category. | pc:source_kinds_family_document (meaning) |
| `web_page` | Web page source kinds category. | pc:source_kinds_web_page (meaning) |
| `the_paper` | The paper source kinds category. | pc:source_kinds_the_paper (meaning) |

### Subjects

Subjects: the values of subjects in vocabulary/site-content.json, version 1.4.0.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `education` | Education, schools and learning. | pc:subject_education (meaning) |
| `culture` | Cultural activity and institutions. | pc:subject_culture (meaning) |
| `health` | Health, medicine and hygiene. | pc:subject_health (meaning) |
| `palestine` | Life and developments in Palestine. | pc:subject_palestine (meaning) |
| `jewish_world` | Jewish communities beyond the immediate locality. | pc:subject_jewish_world (meaning) |
| `literature` | Literary works and literary life. | pc:subject_literature (meaning) |
| `sport` | Sport and sporting associations. | pc:subject_sport (meaning) |
| `economy` | Trade, work and economic conditions. | pc:subject_economy (meaning) |
| `community_affairs` | Local and regional communal life. | pc:subject_community_affairs (meaning) |
| `zionism` | Zionist activity, institutions and campaigns. | pc:subject_zionism (meaning) |
| `international_affairs` | News of the wider world. | pc:subject_international_affairs (meaning) |

### TitleTypes

Title types: the values of title_types in vocabulary/site-content.json, version 1.4.0.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `printed` | The printed words naming a content item or a section. | pc:title_type_printed (meaning) |
| `supplied` | An attributed English name pinned to the text it was made from. | pc:title_type_supplied (meaning) |

### AuthorshipKind

Whether a person or a program wrote a supplied title or a translation.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `person` | A person wrote it. | No direct mapping recorded |
| `model` | A language model wrote it. | No direct mapping recorded |

### AddressGrain

How a mention is pinned to the page: to the words of the printed name, or only to whole regions where the words are not located.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `words` | The mention is pinned to the printed name's words. | No direct mapping recorded |
| `regions` | The mention is pinned to whole regions of print; its printed name is not located. | No direct mapping recorded |

### HttpsUri

A web address that begins https:// and holds no white space, as the Pydantic twin's pattern says; the Zod twin asks for a URL whose protocol is https.

uri; pattern: ^https://[^\s/?#]+[^\s]*$

### PrintedCalendar

The calendar a date was printed or written in.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `gregorian` | The Gregorian calendar. | No direct mapping recorded |
| `hebrew` | The Hebrew calendar; its words are kept as printed and never converted. | No direct mapping recorded |

### SourceDerivationRelation

How a source we hold was made from another: a copy of it, or a transcription of it.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `copy` | A copy of the original record. | ehri:isCopyOf (meaning) |
| `transcription` | A transcription of the original record, which describes it and is not a copy of it. | rico:describesOrDescribed (meaning) |

### SourceMadeBy

Who made a source, as a category: never an agent, so never its creator.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `family` | The family. | No direct mapping recorded |
| `studio` | A photographer's studio. | No direct mapping recorded |
| `institution` | An institution. | No direct mapping recorded |
| `perpetrator` | The perpetrators. | No direct mapping recorded |
| `unknown` | Not known. | No direct mapping recorded |

### SourceQuoteCondition

The owner's condition on a private source's cleared quotes.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `unique_information` | A quote is shown only where no other record states the same (the owner's word of 24 October 2026). | No direct mapping recorded |

### SourcedDatePrecision

How much of a sourced date is known: its year, its month, its day, or a range.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `year` | Only the year is known; the start is written YYYY. | No direct mapping recorded |
| `month` | The year and month are known; the start is written YYYY-MM. | No direct mapping recorded |
| `day` | The day is known; the start is written YYYY-MM-DD. | No direct mapping recorded |
| `range` | The date lies between a start and an end. | No direct mapping recorded |

### MediaDecisionRole

Whose role made a decision about a medium.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `owner` | The owner. | No direct mapping recorded |
| `project` | The project. | No direct mapping recorded |

### MediaGrantedBy

Who gave the permission to show a medium, by role; never a person's name.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `owner` | The owner. | No direct mapping recorded |
| `family` | The family. | No direct mapping recorded |
| `holder` | The holder. | No direct mapping recorded |
| `institution` | An institution. | No direct mapping recorded |

### MediaIdentifiedBy

What identifies a person shown in a picture.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `family` | The family. | No direct mapping recorded |
| `record` | A record. | No direct mapping recorded |
| `inscription` | The picture's own inscription. | No direct mapping recorded |

### MediaKind

What a medium is: an image, a sound recording, a film or a document.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `image` | A still picture, such as a photograph. | pc:media_image (meaning) |
| `audio` | A sound recording. | pc:media_audio (meaning) |
| `video` | A film or video. | pc:media_video (meaning) |
| `document` | A document, with its transcript. | pc:media_document (meaning) |

### MediaWithdrawalReason

Why a medium was withdrawn.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `family` | At the family's request. | No direct mapping recorded |
| `holder` | At the holder's request. | No direct mapping recorded |
| `error` | For an error. | No direct mapping recorded |

### Coordinate

One coordinate of a place, in degrees from -180 to 180. The twins bound the latitude, the first, to -90 to 90; a bound by position in a list cannot be said here (known-looser.yaml).

float; minimum: -180; maximum: 180

### HolderKind

What kind of holder keeps a source.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `institution` | An institution, such as an archive or a library. | ehri:Institution (meaning) |
| `family` | A family holding papers. | ehri:Family (meaning) |
| `private` | A private person holding papers; the name is never published. | rico:Person (meaning) |

### SharedFactRepresentation

The form a fact is kept in: a structured statement, retained prose, or an image path.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `structured` | A structured statement of a released type. | No direct mapping recorded |
| `prose` | Retained prose, kept as other with a proposed type until it is reviewed. | No direct mapping recorded |
| `image` | An image path, kept as other with a proposed type. | No direct mapping recorded |

### ArchiveAddress

A record's address at its archive: it begins https:// and holds no white space. A pattern alone, as the twins' address checks say it, without LinkML's uri format.

string; pattern: ^https://[^\s/?#]+[^\s]*$

### BirthYear

A year of birth, from 1800 to 2100.

integer; minimum: 1800; maximum: 2100

### AgeKnownBy

How a person's age is known.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `birth_year` | The person's own records give one year of birth. | pc:fates_list_age_birth_year (meaning) |
| `birth_announced` | The paper announced the person's birth: the person is the baby of a birth the paper printed. | pc:fates_list_age_birth_announced (meaning) |
| `birth_years_disagree` | The person's own records give years of birth that disagree, so the age is not known. | pc:fates_list_age_birth_years_disagree (meaning) |

### FateDetailKind

The kind of statement a fate detail comes from: a death, a survival or a deportation.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `death` | The person's death, or the death event it names. | pc:fates_list_death (meaning) |
| `survival` | Evidence that the person was alive at a time and place. | pc:fact_types_survival (meaning) |
| `deportation` | The person's forced removal. | pc:fact_types_deportation (meaning) |

### FatesListConfidence

How sure the fate is: the shared record's confidences confirmed and probable.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `confirmed` | The evidence establishes the fate. | pc:confidence_confirmed (meaning) |
| `probable` | The evidence supports the fate with remaining uncertainty. | pc:confidence_probable (meaning) |

### FatesListOutcome

The fates the list holds: the shared record's fate outcomes perished and survived.

| Value | Meaning | Standard mapping |
| --- | --- | --- |
| `perished` | The person perished, as the shared record's fate says. | pc:fate_outcomes_perished (meaning) |
| `survived` | The person survived, as the shared record's fate says. | pc:fate_outcomes_survived (meaning) |

### ExchangeCode

Exactly sixteen lowercase hexadecimal characters. Prompt codes and the stored short input fingerprints share this lexical form; it does not identify the hash algorithm or what is covered. The steps registry owns the byte-level rule.

string; pattern: ^[0-9a-f]{16}$(?![\s\S])

### ExchangeCommit

A full forty-character Git SHA-1 commit id in the steps repository, not an abbreviated id, branch or a claim that this commit exists in the schema repository.

string; pattern: ^[0-9a-f]{40}$(?![\s\S])

### ExchangeDay

A calendar day as YYYY-MM-DD, with JSON Schema date format validation enabled by the consumer. No time of day or timezone is inferred.

date; pattern: ^[0-9]{4}-[0-9]{2}-[0-9]{2}$(?![\s\S])

## Validator responsibilities

The following measured differences are checked by `record compare linkml`. Its report must exercise every listed place, accept every real document and pass the bundled Zod archive and catalog checks. The generated Python models also validate every document and the complete archive. Python-specific API adjustments are recorded in `linkml/python-compatibility.json`, each with synthetic witnesses; retained rules still check dates, uniqueness and agreement between records.

### Required key nullable

Present-and-null is a distinction LinkML's data model does not make.

LinkML has no null apart from absence. A required slot must hold a value, and its JSON Schema refuses null; an optional slot may be left out, and its JSON Schema accepts null. The twins require these keys while permitting null values, so the definition marks them optional to retain that nullable shape, and its JSON Schema accepts a document that leaves the key out. value_presence PRESENT makes gen-json-schema put the key in required and still allow null, but the metamodel says PRESENT has "the same effect as required=true" (status unstable) and the Pydantic validation plugin ignores it, so it is not used.

Enforced by:

- zod/page.schema.ts: Block.unit_id is z.string().nullable(), not optional
- zod/content-item.schema.ts: ReadingStatus.text and .english are nullable, not optional
- zod/site-issue.schema.ts: IssueMention.printed_name is nullable, not optional
- zod/media.schema.ts: MediaDepicted.person_id is nullable, not optional
- pydantic/page.py, pydantic/content_item.py, pydantic/site_issue.py, pydantic/media.py: the same fields typed X \| None with no default
- pruzhany-steps: the bundled Zod validator (schemas/site-next/validate-archive.js), before site_writer installs a document

Exact places:

- `schemas/site/pages.schema.json#/properties/pages/items/properties/blocks/items/properties/unit_id`
- `schemas/site-next/content-items.schema.json#/properties/content_items/items/properties/reading_status/anyOf/0/properties/text`
- `schemas/site-next/content-items.schema.json#/properties/content_items/items/properties/reading_status/anyOf/0/properties/english`
- `schemas/site-next/mentions.schema.json#/properties/mentions/items/properties/printed_name`
- `schemas/site-next/shared-record.schema.json#/properties/media/anyOf/0/items/properties/depicted/items/properties/person_id`

### Optional key not nullable

Present-and-null is a distinction LinkML's data model does not make.

gen-json-schema gives every optional slot a null branch (its --include-null, the default). --no-include-null is one switch for a whole schema and would refuse the null that the 248 optional keys which do allow it accept, so the definition keeps the default and its JSON Schema accepts null here. An optional slot with equals_string needs no entry: const refuses null by itself; so does equals_string_in, which the house style uses for a list of values the naming rule refuses or that are addresses (media rights), and whose enum refuses null too.

Enforced by:

- zod/editions.schema.ts: Edition.holiday, Holiday.hebrewName and HistoricalEvent.endDate are optional, not nullable; measured by record compare linkml on the catalog and synthetic fixtures
- zod/page.schema.ts: Block.confidence is z.number().optional()
- zod/site-common.schema.ts: checked_against is .optional(), not nullable
- zod/shared-record.schema.ts: SharedRecord.holders is z.array(...).optional()
- pydantic/site_common.py: checked_against refuses null in a field validator (check_is_not_null)
- pydantic/shared_record.py: holders has a default and no None; Block.confidence in pydantic/page.py accepts null, so only Zod refuses it
- pruzhany-steps: the bundled Zod validator (schemas/site-next/validate-archive.js), before site_writer installs a document

Exact places:

- `schemas/site/editions.schema.json#/properties/editions/items/properties/holiday`
- `schemas/site/editions.schema.json#/properties/holidays/items/properties/hebrewName`
- `schemas/site/editions.schema.json#/properties/historicalEvents/items/properties/endDate`
- `schemas/site/pages.schema.json#/properties/pages/items/properties/blocks/items/properties/confidence`
- `schemas/site-next/content-items.schema.json#/properties/content_items/items/properties/supplied_title/properties/checked_against`
- `schemas/site-next/content-items.schema.json#/properties/content_items/items/properties/translation/anyOf/0/properties/checked_against`
- `schemas/site-next/content-items.schema.json#/properties/sections/items/properties/supplied_title/anyOf/0/properties/checked_against`
- `schemas/site-next/shared-record.schema.json#/properties/holders`
- `schemas/site-next/shared-record.schema.json#/properties/persons/items/properties/names/items/properties/citations/anyOf/0/items/properties/quote_english/anyOf/0/properties/checked_against`
- `schemas/site-next/shared-record.schema.json#/properties/families/items/properties/names/items/properties/citations/anyOf/0/items/properties/quote_english/anyOf/0/properties/checked_against`
- `schemas/site-next/shared-record.schema.json#/properties/places/items/properties/names/items/properties/citations/anyOf/0/items/properties/quote_english/anyOf/0/properties/checked_against`
- `schemas/site-next/shared-record.schema.json#/properties/organizations/items/properties/names/items/properties/citations/anyOf/0/items/properties/quote_english/anyOf/0/properties/checked_against`
- `schemas/site-next/shared-record.schema.json#/properties/sources/items/properties/title_english/anyOf/0/properties/checked_against`
- `schemas/site-next/shared-record.schema.json#/properties/facts/items/properties/citations/items/properties/quote_english/anyOf/0/properties/checked_against`
- `schemas/site-next/shared-record.schema.json#/properties/relations/items/properties/citations/items/properties/quote_english/anyOf/0/properties/checked_against`
- `schemas/site-next/shared-record.schema.json#/properties/media/anyOf/0/items/properties/family_words/anyOf/0/properties/quote_english/anyOf/0/properties/checked_against`

### Position wise bounds

LinkML has no constraint by position within a list, which is what JSON Schema's prefixItems is.

A multivalued slot has one range and one bound for every item. The definition bounds each of a box's four numbers at least 0 (NonNegativeNumber), so it accepts a width or a height of 0, and each coordinate from -180 to 180, so it accepts a latitude beyond 90. A class with named parts would hold every bound but change the stored shape of a box and of coordinates, which the plan rules out (section 10).

Enforced by:

- zod/site-common.schema.ts: pixelBox, a z.tuple of nonnegative, nonnegative, positive, positive
- zod/shared-record.schema.ts: Place.coordinates, a z.tuple of min(-90).max(90) and min(-180).max(180)
- pydantic/site_common.py: PrintedAddress.bbox, a tuple with ge=0, ge=0, gt=0, gt=0
- pydantic/shared_record.py: Place.coordinates, a tuple with ge=-90, le=90 and ge=-180, le=180
- pruzhany-steps: the bundled Zod validator (schemas/site-next/validate-archive.js), before site_writer installs a document

Exact places:

- `schemas/site-next/content-items.schema.json#/properties/content_items/items/properties/printed_title/anyOf/0/properties/addresses/items/properties/bbox`
- `schemas/site-next/content-items.schema.json#/properties/content_items/items/properties/supplied_title/properties/based_on/properties/addresses/items/properties/bbox`
- `schemas/site-next/content-items.schema.json#/properties/content_items/items/properties/translation/anyOf/0/properties/based_on/properties/addresses/items/properties/bbox`
- `schemas/site-next/content-items.schema.json#/properties/sections/items/properties/printed_title/properties/addresses/items/properties/bbox`
- `schemas/site-next/content-items.schema.json#/properties/sections/items/properties/supplied_title/anyOf/0/properties/based_on/properties/addresses/items/properties/bbox`
- `schemas/site-next/mentions.schema.json#/properties/mentions/items/properties/addresses/items/properties/bbox`
- `schemas/site-next/shared-record.schema.json#/properties/persons/items/properties/names/items/properties/citations/anyOf/0/items/properties/quote_english/anyOf/0/properties/based_on/properties/addresses/anyOf/0/items/properties/bbox`
- `schemas/site-next/shared-record.schema.json#/properties/persons/items/properties/names/items/properties/citations/anyOf/0/items/properties/addresses/anyOf/0/items/properties/bbox`
- `schemas/site-next/shared-record.schema.json#/properties/families/items/properties/names/items/properties/citations/anyOf/0/items/properties/quote_english/anyOf/0/properties/based_on/properties/addresses/anyOf/0/items/properties/bbox`
- `schemas/site-next/shared-record.schema.json#/properties/places/items/properties/names/items/properties/citations/anyOf/0/items/properties/quote_english/anyOf/0/properties/based_on/properties/addresses/anyOf/0/items/properties/bbox`
- `schemas/site-next/shared-record.schema.json#/properties/places/items/properties/coordinates/anyOf/0`
- `schemas/site-next/shared-record.schema.json#/properties/organizations/items/properties/names/items/properties/citations/anyOf/0/items/properties/quote_english/anyOf/0/properties/based_on/properties/addresses/anyOf/0/items/properties/bbox`
- `schemas/site-next/shared-record.schema.json#/properties/sources/items/properties/title_english/anyOf/0/properties/based_on/properties/addresses/anyOf/0/items/properties/bbox`
- `schemas/site-next/shared-record.schema.json#/properties/facts/items/properties/citations/items/properties/quote_english/anyOf/0/properties/based_on/properties/addresses/anyOf/0/items/properties/bbox`
- `schemas/site-next/shared-record.schema.json#/properties/facts/items/properties/citations/items/properties/addresses/anyOf/0/items/properties/bbox`
- `schemas/site-next/shared-record.schema.json#/properties/relations/items/properties/citations/items/properties/quote_english/anyOf/0/properties/based_on/properties/addresses/anyOf/0/items/properties/bbox`
- `schemas/site-next/shared-record.schema.json#/properties/relations/items/properties/citations/items/properties/addresses/anyOf/0/items/properties/bbox`
- `schemas/site-next/shared-record.schema.json#/properties/media/anyOf/0/items/properties/family_words/anyOf/0/properties/quote_english/anyOf/0/properties/based_on/properties/addresses/anyOf/0/items/properties/bbox`

### Exclusive minimum on a number

LinkML's bounds are inclusive only.

minimum_value is inclusive and metamodel 1.12.0 has no exclusive bound, so the definition says at least 0 and accepts a duration of 0. none_of with equals_number 0 does refuse 0 in the generated JSON Schema (minimum 0 and not const 0), but the generator then drops the null branch the export allows on this optional key (measured), so it is not used. A whole number above 0 needs no entry: minimum_value 1 says the same (PositiveInteger).

Enforced by:

- zod/media.schema.ts: Media.duration is z.number().positive().nullish()
- pydantic/media.py: Media.duration is Field(gt=0) or None
- pruzhany-steps: the bundled Zod validator (schemas/site-next/validate-archive.js), before site_writer installs a document

Exact places:

- `schemas/site-next/shared-record.schema.json#/properties/media/anyOf/0/items/properties/duration/anyOf/0`

The complete refinement inventory is in `linkml/checks/documents.yaml` and `linkml/checks/record.yaml`. Rules about uniqueness, agreement between files, citation content and identity remain with the validators and record rule catalog.

## Requirements still planned

These are requirements recorded by the project, not extra fields accepted by the schemas. Existing family records, word boxes and corrections are not being declared absent; the gaps below describe what remains to complete their contracts.

### Stable line and word identifiers

Lines and word boxes already exist in rebuilt Impresso editions. The physical module now defines computed positional region, line and word identifiers for the last written segmentation. Matching across segmentation changes and redirect or tombstone behavior remain the identity lifecycle's work (record-book-two ticket 05).

Source: `steps:docs/record/end-state.md:204` — “ids exist for pages, blocks, pieces and people, but not for lines and words”.

### Trust recorded for each word

Record a word's own check level, so correcting it does not mark the entire line or piece as checked. Existing piece-level checks remain useful evidence.

Source: `steps:docs/record/end-state.md:60` — “Correcting a word marks that word as person-checked, not its line or piece.”.

### Evidence for joins and non-joins

Make existing identity decisions complete and consistent, retaining evidence, attribution and date for joins and decisions that two records are different. Uncertain identity remains an allowed outcome.

Source: `steps:docs/record/end-state.md:97` — “Joins and "these are different" rulings are both recorded, each with its evidence, who made it and when.”.

### Family relationships supported by evidence

Family records already have a shape. Complete the evidence and reconstruction of their relationships where the sources allow it; no target count is imposed.

Source: `steps:docs/record/end-state.md:239` — “Families are reconstructed where evidence allows, with no count target.”.

### Works and typed organizations

Define works and finish organization typing, resolving local entities and recording outside links or explicit lack of a link for world entities.

Source: `steps:docs/record/end-state.md:242` — “Organizations and works:** typed; local ones resolved; world ones linked or marked unlinkable.”.
