---
title: 'Block 102: Redrawing Three Properties After a Street Plan'
summary: 'An implementation act for one city block: three properties cut by a new street plan, each owner''s land contribution worked out, and new lots laid out with Greek Grid coordinates. Rechecked in 2026, the drawing holds to the centimeter, but one column of the table compared the wrong figures, and the block''s balance came out at 6,142 m² instead of 450.'
date: 2024-08-29
category: 'school'
fields: ['geodesy']
context: 'Coursework · Street Plans and Implementation Acts · Aristotle University of Thessaloniki'
tags: ['Implementation act', 'Land readjustment', 'Cadastre', 'Greek Grid (EGSA87)', 'AutoCAD', 'Excel', 'Python']
thumbnail: '/images/block102-act-square.webp'
thumbnailAlt: 'A city block drawn as a tilted rectangle with a dashed red outline, divided into an orange lot 4, a blue lot 16, a green lot 17 and a small gray corner lot'
downloads:
  - label: 'Coordinates of the new lots (Greek Grid, EGSA87)'
    href: '/downloads/block102-act-coordinates.csv'
    note: 'CSV · 1 KB'
dataSource:
  - label: 'Course extract of an approved street plan with the original property lines (AutoCAD); contribution rules from the course lectures'
links:
  - label: 'Valuing a flat in Peraia by comparison'
    href: '/projects/school-peraia-property-valuation'
  - label: 'Thermi: an urban plan, from the municipality to the street grid'
    href: '/projects/school-thermi-urban-plan'
---

When a Greek street plan is extended over land that is already owned,
an implementation act (πράξη εφαρμογής) turns the old property lines into
buildable lots. Each owner gives up part of their land for streets and
squares, and the remaining land in each block is redrawn so that every
owner ends up with what the law says they are owed. The course gave each
of us an extract of an approved plan in AutoCAD, and our student number
picked the block. Mine was block 102, with three properties: lots 4, 16
and 17.

The steps follow the act's standard table. I measured the three properties
in AutoCAD, 5,159, 2,100 and 1,861 m². The land contribution is 10% of the
first 500 m², 20% of the next 500 and 30% of the rest. Taking it away leaves
each owner's entitled area, the theoretical final area (Θ.Ε.Τ.Ι.): 3,761,
1,620 and 1,453 m². A second, smaller contribution is paid in money,
reckoned on the entitled area. The new street line takes 1,040, 317 and
480 m² from the three properties, and what is left of each inside the block
is compared with its entitlement. Where a property has more land inside the
block than it is owed, it gives the surplus to its neighbors; where it has
less, it receives land.

Then the block is redrawn. Lots in this area must be at least 800 m² with
25 m of frontage, or 500 m² and 15 m by exception. I kept the owners close
to where they were, moved the lines until each lot came within 3 m² of its
entitlement, and listed every corner in Greek Grid (EGSA87) coordinates. A
small corner lot, Ν01, took the 444 m² left over.

<figure>
  <img src="/images/block102-act-lots.webp" width="1600" height="911" loading="lazy" alt="Two drawings of the same block, north up, at one scale with 20 m scale bars. Left, before: three properties in orange (lot 4, 5,159 m²), blue (lot 16, 2,100 m²) and green (lot 17, 1,861 m²), with a dashed red rectangle inside them for the new block boundary; the strips outside it are hatched. Lot 4 fills the northeast half, lots 16 and 17 share the southwest half. Right, after: the block alone, a rectangle tilted 45 degrees with corners labeled A, Λ, Κ and Η. Lot 4 is 3,764 m² (entitled 3,761), lot 16 is 1,623 m² (entitled 1,620), lot 17 is 1,453 m² (entitled 1,453), and a gray corner lot Ν01 of 444 m² sits at the east corner between Β, Γ, Δ and Λ." />
  <figcaption>Block 102 before and after. The new lots are drawn from the submitted coordinate table; the original property lines are traced from a screenshot in the report.</figcaption>
</figure>

## The recheck

The coordinates hold up. Computing the lot areas from the submitted
coordinate table gives the report's figures to within 0.004 m², and the
four lots add up to the block, 7,283.71 m², exactly as much land as the
three properties had inside it. For the figure, I traced the original
property lines from a screenshot in the report and tied it to the surveyed
block corners. The fit is within 5 cm at the corners, and the traced areas
come within 1.3% of the measured ones.

The table does not hold up. The column for the surplus or shortfall of each
property should be its land inside the block minus its entitlement. It was
filled in with the land inside the block minus the money contribution
instead, for all three lots: 3,442, 1,535 and 1,165 m² owed by the owners,
and a block balance of 6,142 m². With the right figures, lot 4 has 358 m²
more than it is owed, lot 16 has 164 m² more, and lot 17 has 72 m² less,
because the street took more of it than its land contribution. The balance
is 450 m².

That is exactly what the drawing shows. Lot 17 ends up 72 m² larger than
its land inside the block, and the 450 m² surplus is the corner lot Ν01,
444 m², plus the 6 m²
by which the three lots ended up over their entitlements. The lots were
drawn from the right numbers; only the table and the report's text carry
the wrong ones.

One question the report leaves open is the corner lot itself. At 444 m², Ν01
is below the 500 m² minimum even by exception, although its 15.8 m frontage
would pass, so it cannot be built on alone. The report does not say who it
goes to.
