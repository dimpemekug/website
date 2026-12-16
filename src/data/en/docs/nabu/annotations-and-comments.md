---
title: "Annotations and comments"
description: "Nabu's annotation tools: text markup, shapes, notes, stamps, measurements, voice notes, and Apple Pencil, with comments, replies, status, and a summary."
project: "nabu"
order: 6
section: "Annotating"
---

Annotations sit on top of the page and can be moved, changed, and removed: they're the ones other PDF apps show too.

## The tools

On the Mac they're in the **Comment** section of the Markup toolbar and in **Tools › Annotate**; on iPhone and iPad in the **Annotate** menu of the bottom bar. Shortcuts are in [Keyboard shortcuts](/en/projects/nabu/docs/keyboard-shortcuts).

| Group | Tools |
| :--- | :--- |
| Text markup | **Highlight**, **Underline**, **Strikethrough** |
| Drawing and shapes | **Draw**, **Rectangle**, **Oval**, **Line**, **Arrow**, **Polygon**, **Connected Lines**, **Cloud** |
| Text | **Text Box**, **Callout**, **Note** |
| Other | **Stamp**, **Signature**, **Image**, **Link** |
| Measurements | **Distance**, **Perimeter**, **Area** |

- **Text markup**: with text selected it's marked right away; otherwise choose the tool and drag across the text.
- **Shapes from the pen**: with **Draw**, if you hold the mouse or your finger still for half a second at the end of a stroke, the drawing becomes a clean shape: a line, an arrow, a rectangle, an oval, or a polygon, with the same color and width.
- **Polygon**, **Connected Lines**, **Perimeter**, and **Area** are drawn point by point: <kbd>↩</kbd> on the Mac, or **Done** on iPhone and iPad, closes the path; on iPhone and iPad **Remove Last Point** takes back the last tap.
- After you add a shape or a note you go back to selection; the pen, text markup, and measurements stay active so you can use them again.
- **Style**: color, line width, and text size can be changed for each annotation, in the Markup toolbar on the Mac or with the **Style** button on iPhone and iPad. The starting values are in [Settings](/en/projects/nabu/docs/settings).

### Stamps

**Approved**, **Rejected**, **Draft**, **Confidential**, **Received**, **Paid**, **Reviewed**, and **Copy**, in green, red, or blue. At first they also carry the date and time; turn that off with **Add Date and Time** on the Mac or **Include Date** on iPhone and iPad.

### Measurements

For a floor plan or a technical drawing choose the **Scale** (from 1:1 to 1:1000) and the **Unit** (mm, cm, m, in, ft). The scale is saved with the measurement.

### Voice notes (iPhone and iPad)

In **Annotate › Voice Note** you record a message and add it to a spot on the page, as an audio attachment (AAC) of the PDF. Tap it to listen. The microphone is used only while you record.

### Apple Pencil (iPad)

On iPad you write and draw with Apple Pencil: the stroke follows pressure and tilt. Double-tap and the squeeze of Apple Pencil Pro do what you chose in the system settings (eraser, previous tool, or palette). If you chose in the system settings to draw only with Apple Pencil, your finger scrolls the page. The **Eraser** (iPhone and iPad only) erases whole freehand strokes.

## Moving and changing annotations

Click an annotation to select it, then drag or resize it. On the Mac:

- the arrow keys move it by one point, with <kbd>⇧</kbd> by ten;
- <kbd>⌥</kbd> + drag makes a copy; there's also **Edit › Duplicate Annotation**;
- **Bring to Front** and **Send to Back** change the order;
- <kbd>⌫</kbd> deletes it.

## Comments, replies, and status

Every annotation can have a comment. In the annotation list (the sidebar on the Mac, the **Contents** sheet on iPhone and iPad) you answer with **Reply…**, and the replies form a conversation. The **Status** follows the PDF standard: **No Status**, **Accepted**, **Rejected**, **Cancelled**, or **Completed**.

**Filter** shows only the annotations by one **Author** or with one **Status**. With **Add my name to annotations** (on at first) each annotation carries your name as its author, which other PDF apps show.

## Annotation summary

**Export Annotation Summary…** (on the Mac also at the bottom of the annotation list; on iPhone and iPad in **Export**) makes a list of all annotations with page, author, date, marked text, comments, and replies, as **Markdown**, **Plain Text**, or **PDF**. With **Only annotations with a comment or marked text** you leave out shapes and drawings with no comment. Form fields, links, and redaction areas aren't included.
