---
title: "Free metabolic health tracker spreadsheet (Excel and CSV): log cholesterol ratios, waist and glucose weekly"
description: A free metabolic health tracker spreadsheet (Excel and CSV): log cholesterol ratios, waist, glucose and ketones weekly, with UK reference ranges built in.
date: 2026-12-01
updated: 2026-12-02
author: Meterbolic Team
category: Tools
tags: Tools, Measurement, How-to, Lipids
download: /downloads/meterbolic-metabolic-health-tracker.xlsx
downloadLabel: Download the tracker (Excel, free)
downloadNote: No sign-up. Also available as CSV.
takeaways:
  - One free spreadsheet, four sheets: settings, a 52-week log, a summary and a guide to the ranges.
  - Type in your weekly numbers; it calculates TC÷HDL, TG÷HDL, non-HDL and waist÷height automatically.
  - The summary compares your first six weeks with your latest six, which is the shortest window that counts as a trend.
  - Measure on the same day, at the same time, under the same conditions, or the trend will be noise.
  - A CSV version works in Google Sheets and Numbers, and Meo does the same job automatically if you would rather not keep a spreadsheet.
faq:
  - q: What does the metabolic health tracker spreadsheet record?
    a: Weekly date, weight, waist, total cholesterol, HDL, LDL, triglycerides, fasting glucose, ketones, sleep hours and a notes column. From those it calculates total cholesterol divided by HDL, triglycerides divided by HDL, non-HDL cholesterol and waist divided by height, and it summarises your first six weeks against your latest six.
  - q: Does the tracker work in Google Sheets or Apple Numbers?
    a: The Excel file opens in both, and the formulas have been kept simple so they carry over. If anything looks odd, use the CSV version, which is a plain table you can paste into any spreadsheet and add your own formulas to.
  - q: Which units does it use?
    a: UK units by default: mmol/L for lipids and glucose, centimetres for waist and height, kilograms for weight. The Settings sheet lets you note your units, and the Guide sheet has the conversion factors if your meter reports in mg/dL or you prefer inches and pounds.
  - q: How often should I fill it in?
    a: Once a week, on the same day and at the same time, ideally first thing in the morning before food. Lipids and glucose vary a lot across a day and between days, so matched weekly readings are the only way to see a real trend.
  - q: Is the tracker a medical record?
    a: No. It is a personal log for spotting trends. The ranges in the Guide sheet are the published NHS, HEART UK and research cut-offs, included for context. Take anything that concerns you to your GP rather than acting on the spreadsheet alone.
---

This is a free metabolic health tracker spreadsheet that does the arithmetic most people skip. You type in a weekly set of readings, lipids from a finger-prick meter, your waist, a morning glucose, and it works out the two cholesterol ratios, non-HDL and your waist-to-height ratio, then compares your first six weeks with your latest six. It is an Excel file, it opens in Google Sheets and Numbers, and there is a CSV version for anyone who prefers a plain table. No sign-up, no email.

## What is in the file

The workbook has four sheets. Everything you need to type is in orange cells; everything else is calculated.

### Settings

Three inputs: your height, your preferred units and the date of your first reading. Height feeds the waist-to-height calculation on every row. The start date fills in the week dates on the log so you do not have to type them.

### Weekly log

Fifty-two rows, one per week. The orange input columns are:

| Column | Units (UK default) | Notes |
| --- | --- | --- |
| Date | | Filled from the start date; overwrite if you miss a week |
| Weight | kg | Optional. The least useful number on the sheet |
| Waist | cm | Midpoint between lowest rib and hip bone, end of normal breath out |
| Total cholesterol | mmol/L | From a finger-prick meter or a lab panel |
| HDL | mmol/L | |
| LDL | mmol/L | Measured or calculated, whichever your meter gives |
| Triglycerides | mmol/L | Fasting, or note if not |
| Fasting glucose | mmol/L | Morning, before food |
| Ketones | mmol/L | Optional. Blood ketone meter |
| Sleep | hours | Average for the week, or the night before |
| Notes | | Illness, travel, a heavy weekend: anything that explains an odd reading |

The calculated columns, which fill themselves as soon as the inputs are present, are:

- **TC ÷ HDL**, the ratio UK risk tools use.
- **TG ÷ HDL**, the ratio that tracks insulin resistance.
- **Non-HDL cholesterol**, total minus HDL, which is the number NHS targets are now written against.
- **Waist ÷ height**, the measure NICE recommends alongside BMI.

We explain what each of the ratios means in [the two cholesterol ratios worth watching](/blog/two-cholesterol-ratios-worth-watching), and you can sanity-check any single week's numbers with [our cholesterol ratio calculator](/blog/cholesterol-ratio-calculator).

### Summary

This sheet averages your first six logged weeks and your latest six for every column, and shows the difference. Six is deliberate: it is the shortest run that smooths out the week-to-week noise in lipids and glucose. Two readings are an anecdote; six matched readings are a trend. If you have fewer than six weeks logged, the sheet says so rather than pretending.

### Guide

A reference sheet with the published ranges, included for context rather than as targets:

- NHS and HEART UK cholesterol guidance: total cholesterol 5 mmol/L or below, HDL above 1 mmol/L for men and 1.2 for women, LDL 3 or below, non-HDL 4 or below, and a TC÷HDL ratio below 6; fasting triglycerides below 1.7 mmol/L.
- The McLaughlin triglyceride-to-HDL cut-off for insulin resistance: 3.0 in mg/dL, about 1.3 in mmol/L.
- The NICE waist-to-height bands: under 0.5 healthy, 0.5 to 0.59 increased central adiposity, 0.6 and above further increased.
- The HbA1c and fasting glucose bands used in the UK.
- Unit conversions: cholesterol mg/dL to mmol/L (divide by 38.67), triglycerides (divide by 88.57), glucose (divide by 18), inches to cm, pounds to kg.

## How to use it week by week

The spreadsheet is only as good as the readings going into it. The rules are the ones we set out in [how to get a finger-prick lipid reading you can trust](/blog/finger-prick-lipid-reading-you-can-trust):

1. **Pick one morning a week and stick to it.** Before food, before coffee, before exercise. Fasting matters most for triglycerides and glucose.
2. **Measure your waist first**, standing, at the midpoint between your lowest rib and hip bone, at the end of a normal breath out. [Our waist-to-height guide](/blog/waist-to-height-ratio-calculator) covers the technique.
3. **Warm your hands, use the side of the fingertip, wipe the first drop.** Technique is the difference between signal and noise with a home meter.
4. **Type the numbers in straight away**, then write a note if anything was unusual that week. In three months the note is what makes an odd reading make sense.
5. **Do not react to a single week.** Triglycerides alone can swing by 20% or more day to day. Look at the Summary sheet once you have six weeks, and again at twelve.

## Which numbers to watch, and why

If you only look at three columns, make them these:

- **TG ÷ HDL.** This moves within weeks when carbohydrate quality, alcohol or sleep change, and it rises years before fasting glucose does. Below about 0.87 in mmol/L is the pattern associated with good insulin sensitivity; above 1.3 is the research cut-off linked with insulin resistance.
- **Waist ÷ height.** Visceral fat is the first fat to go when habits change, so the tape moves before the scales do. Under 0.5 is the target NICE sets.
- **Non-HDL.** This captures all the cholesterol carried in particles that can end up in artery walls, and it is the number UK targets are now expressed in. 4 mmol/L or below is the NHS figure.

Fasting glucose is worth logging but moves last. If it is drifting up over months, that is a conversation for your GP, and [our HbA1c guide](/blog/hba1c-normal-range-uk) explains what the blood test they will offer does and does not show.

## The CSV version

If you prefer Google Sheets, Numbers or anything else, the [CSV version](/downloads/meterbolic-metabolic-health-tracker.csv) is the same 52-week log as a plain table with the column headings in place. Paste it into a blank sheet and add your own formulas, or just use it as a log. The ratio formulas are simple: total cholesterol divided by HDL, triglycerides divided by HDL, total minus HDL, waist divided by height.

## If you would rather not keep a spreadsheet

We built this because the arithmetic and the discipline of weekly matched readings are what make home measurement useful, and a spreadsheet is the simplest way to get both. It is also the reason we built Meo. [The Meo app](https://meo.meterbolic.com/) logs each reading from the meter, calculates the same ratios, plots them against your own baseline and explains in plain English what moved and what most likely drove it. The meters and sensors ship from [the Meterbolic shop](https://shop.meterbolic.com/). If you like a spreadsheet, keep the spreadsheet; the point is the trend, not the tool.

Meo and the Meterbolic meters are wellness and monitoring tools. They do not diagnose or treat any condition, and neither does a spreadsheet. If a trend worries you, take it to your GP.

## Sources

- NHS. High cholesterol: what is high cholesterol? and cholesterol levels. nhs.uk.
- HEART UK. Understanding your cholesterol test results. heartuk.org.uk.
- McLaughlin T, Abbasi F, Cheal K, et al. Use of metabolic markers to identify overweight individuals who are insulin resistant. *Annals of Internal Medicine* 2003;139(10):802–809.
- National Institute for Health and Care Excellence. Overweight and obesity management. NICE guideline NG246, 2025.
- World Health Organization. Use of glycated haemoglobin (HbA1c) in the diagnosis of diabetes mellitus. Geneva: WHO, 2011.
