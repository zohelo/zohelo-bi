# Chart library (packages/visuals)

Common rules first, then one requirement per chart type.

## BI-136 Charts fit their container `observed`
- Given any chart
- When its box changes size
- Then it is redrawn at the real pixel width with fixed font sizes, a phone layout under 480 px and, when filling a card, the offered height

Evidence: z/ZChart.tsx, scale.ts, scene.tsx, format.ts, zchart.css.

## BI-137 Read-out by pointer and keyboard `observed`
- Given a chart
- When it is hovered or focused and arrowed (Home, End, Escape)
- Then the nearest point is shown in a tooltip, keyboard steps are announced, the drawing is one named image for screen readers

Evidence: z/ZChart.tsx.

## BI-138 Table form of every chart `observed`
- Given any chart
- When its table is asked
- Then caption, columns and rows with numeric marks give the same numbers; legend entries match the drawing

Evidence: z/table.tsx.

## BI-139 Variant catalogue `observed`
- Given the chart library
- When variants are listed
- Then each variant has a unique id under its type, a drawable type, a style and business function, and may declare what data it needs

Evidence: z/library.ts, families.ts, modules.test.ts.

## BI-140 Voivodeship geometry `observed`
- Given map charts
- When they are drawn
- Then 16 voivodeships have a tile cell, an outline and a centre; missing values stay empty

Evidence: z/tiles.ts, polandMap.ts.

## BI-141 Colours come from tokens `observed`
- Given a drawing
- When it is painted
- Then colours are CSS token variables, never literals in components

Evidence: z/scene.tsx, README.md code rules.

## BI-142 Documented samples `observed`
- Given the guide
- When it shows the library
- Then one synthetic sample per type and variant is drawn and loaded only there

Evidence: z/samples*.ts.

## BI-143 Chart type line-band `observed`
- Given data for type line-band
- When the chart library draws it
- Then it shows one series over time with a target band and the last value labelled; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-144 Chart type line-highlight `observed`
- Given data for type line-highlight
- When the chart library draws it
- Then it shows a highlighted series against context lines with end labels; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-145 Chart type columns `observed`
- Given data for type columns
- When the chart library draws it
- Then it shows values per period with a zero line and a negative colour; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-146 Chart type contributions `observed`
- Given data for type contributions
- When the chart library draws it
- Then it shows signed stacked contributions per period with the total as a dot; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-147 Chart type small-multiples `observed`
- Given data for type small-multiples
- When the chart library draws it
- Then it shows one small panel per category on a shared scale; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-148 Chart type area-share `observed`
- Given data for type area-share
- When the chart library draws it
- Then it shows 100% stacked area of parts over time; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-149 Chart type ranked-bars `observed`
- Given data for type ranked-bars
- When the chart library draws it
- Then it shows horizontal bars sorted by value with highlight and reference; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-150 Chart type grouped-bars `observed`
- Given data for type grouped-bars
- When the chart library draws it
- Then it shows two or three series side by side per category; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-151 Chart type dumbbell `observed`
- Given data for type dumbbell
- When the chart library draws it
- Then it shows change between two points per category; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-152 Chart type slope `observed`
- Given data for type slope
- When the chart library draws it
- Then it shows two periods joined per category; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-153 Chart type diverging-bars `observed`
- Given data for type diverging-bars
- When the chart library draws it
- Then it shows positive and negative bars around zero; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-154 Chart type bullet `observed`
- Given data for type bullet
- When the chart library draws it
- Then it shows value against target band and tick; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-155 Chart type waterfall `observed`
- Given data for type waterfall
- When the chart library draws it
- Then it shows parts adding up to a total; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-156 Chart type stacked-bars `observed`
- Given data for type stacked-bars
- When the chart library draws it
- Then it shows 100% stacked horizontal bars; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-157 Chart type segmented-bar `observed`
- Given data for type segmented-bar
- When the chart library draws it
- Then it shows one whole split into 3 to 6 labelled parts; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-158 Chart type pyramid `observed`
- Given data for type pyramid
- When the chart library draws it
- Then it shows two groups mirrored by age band; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-159 Chart type histogram `observed`
- Given data for type histogram
- When the chart library draws it
- Then it shows distribution of one measure across units; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-160 Chart type scatter `observed`
- Given data for type scatter
- When the chart library draws it
- Then it shows two measures, one dot per unit; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-161 Chart type tile-map `observed`
- Given data for type tile-map
- When the chart library draws it
- Then it shows 16 voivodeships as a tile grid in 4 classes; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-162 Chart type heatmap `observed`
- Given data for type heatmap
- When the chart library draws it
- Then it shows two categories as a 5-class colour grid; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-163 Chart type sparkline-table `observed`
- Given data for type sparkline-table
- When the chart library draws it
- Then it shows indicators with trend, value and change in rows; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-164 Chart type area `observed`
- Given data for type area
- When the chart library draws it
- Then it shows one to three series filled to zero; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-165 Chart type stacked-area `observed`
- Given data for type stacked-area
- When the chart library draws it
- Then it shows parts stacked over time in absolute values; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-166 Chart type stacked-columns `observed`
- Given data for type stacked-columns
- When the chart library draws it
- Then it shows parts stacked per period with the total on top; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-167 Chart type combo `observed`
- Given data for type combo
- When the chart library draws it
- Then it shows columns of one measure and a line of another on one axis; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-168 Chart type bump `observed`
- Given data for type bump
- When the chart library draws it
- Then it shows rank of each category over time; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-169 Chart type lollipop `observed`
- Given data for type lollipop
- When the chart library draws it
- Then it shows ranked dots on stems; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-170 Chart type dot-plot `observed`
- Given data for type dot-plot
- When the chart library draws it
- Then it shows two or three values per category as dots; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-171 Chart type ranking-table `observed`
- Given data for type ranking-table
- When the chart library draws it
- Then it shows rank, change of rank, bar, value and change; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-172 Chart type treemap `observed`
- Given data for type treemap
- When the chart library draws it
- Then it shows parts of a whole as nested rectangles; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-173 Chart type boxplot `observed`
- Given data for type boxplot
- When the chart library draws it
- Then it shows quartiles, median and outliers per group; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-174 Chart type choropleth `observed`
- Given data for type choropleth
- When the chart library draws it
- Then it shows 16 voivodeships on a map in 4 classes; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-175 Chart type ibcs-columns `observed`
- Given data for type ibcs-columns
- When the chart library draws it
- Then it shows actual against previous year per period with absolute and relative difference; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-176 Chart type ibcs-bars `observed`
- Given data for type ibcs-bars
- When the chart library draws it
- Then it shows actual against previous year per category; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-177 Chart type variance-columns `observed`
- Given data for type variance-columns
- When the chart library draws it
- Then it shows columns with the difference from previous year coloured and per cent pins; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-178 Chart type variance-bars `observed`
- Given data for type variance-bars
- When the chart library draws it
- Then it shows bars with the difference from previous year and per cent pins; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-179 Chart type bridge `observed`
- Given data for type bridge
- When the chart library draws it
- Then it shows previous year through drivers to actual; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-180 Chart type pie `observed`
- Given data for type pie
- When the chart library draws it
- Then it shows 2 to 5 parts of a whole, optionally a ring with total; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-181 Chart type waffle `observed`
- Given data for type waffle
- When the chart library draws it
- Then it shows a 10 by 10 grid with parts highlighted; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-182 Chart type strip `observed`
- Given data for type strip
- When the chart library draws it
- Then it shows one dot per unit along one axis per group; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-183 Chart type fan `observed`
- Given data for type fan
- When the chart library draws it
- Then it shows a median with percentile bands or scenarios; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-184 Chart type symbol-map `observed`
- Given data for type symbol-map
- When the chart library draws it
- Then it shows voivodeship map with sized circles; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-185 Chart type sankey `observed`
- Given data for type sankey
- When the chart library draws it
- Then it shows two-stage flows; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-186 Chart type kpi-card `observed`
- Given data for type kpi-card
- When the chart library draws it
- Then it shows one headline value with change, optional trend or target; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-187 Chart type sparkline `observed`
- Given data for type sparkline
- When the chart library draws it
- Then it shows a small line or columns without axes; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-188 Chart type table `observed`
- Given data for type table
- When the chart library draws it
- Then it shows plain table, optionally with heat, bars or sparks; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-189 Chart type pareto `observed`
- Given data for type pareto
- When the chart library draws it
- Then it shows parts from the largest as shares with the cumulative line; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## BI-190 Chart type scorecard `observed`
- Given data for type scorecard
- When the chart library draws it
- Then it shows indicators judged against yardsticks with value, rule, EU-27 and verdict in words; it has a matching table and legend from the same data

Evidence: visuals/src/z/{ZChart.tsx,table.tsx,draw*.tsx}, types.ts.

## Code paths and coverage

| Code path | Requirements |
|---|---|
| `packages/visuals/src/z/ZChart.tsx` | BI-136, BI-137, BI-143, BI-144, BI-145, BI-146, BI-147, BI-148, BI-149, BI-150, BI-151, BI-152, BI-153, BI-154, BI-155, BI-156, BI-157, BI-158, BI-159, BI-160, BI-161, BI-162, BI-163, BI-164, BI-165, BI-166, BI-167, BI-168, BI-169, BI-170, BI-171, BI-172, BI-173, BI-174, BI-175, BI-176, BI-177, BI-178, BI-179, BI-180, BI-181, BI-182, BI-183, BI-184, BI-185, BI-186, BI-187, BI-188, BI-189, BI-190 |
| `packages/visuals/src/z/{draw*.tsx,types.ts}` | BI-143, BI-144, BI-145, BI-146, BI-147, BI-148, BI-149, BI-150, BI-151, BI-152, BI-153, BI-154, BI-155, BI-156, BI-157, BI-158, BI-159, BI-160, BI-161, BI-162, BI-163, BI-164, BI-165, BI-166, BI-167, BI-168, BI-169, BI-170, BI-171, BI-172, BI-173, BI-174, BI-175, BI-176, BI-177, BI-178, BI-179, BI-180, BI-181, BI-182, BI-183, BI-184, BI-185, BI-186, BI-187, BI-188, BI-189, BI-190 |
| `packages/visuals/src/z/table.tsx` | BI-138 |
| `packages/visuals/src/z/{library,families}.ts` | BI-139 |
| `packages/visuals/src/z/{tiles,polandMap}.ts` | BI-140 |
| `packages/visuals/src/z/{scene.tsx,scale.ts,format.ts,zchart.css}` | BI-136, BI-141 |
| `packages/visuals/src/z/samples*.ts` | BI-142 |
| `packages/visuals/src/z/index.tsx` | BI-136 |
| `packages/visuals/src/index.ts` | BI-136 |
| `packages/visuals/src/samples.ts` | BI-142 |
