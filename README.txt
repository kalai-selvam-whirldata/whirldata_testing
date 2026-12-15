Semantic modeling and ontology: standalone copy
===============================================
Made 2026-12-02. This is a snapshot; the live site is not changed and does not read from this folder.

content\semantic-modeling.json   The page content (URL: /services/semantic-modeling).
                                 Live location: content\whirldatascience\pages\services\semantic-modeling.json
images\                          Every image the page uses, plus the share-preview image:
                                 v1-semantic-glass-nodes.jpg  current hero
                                 v1-semantic-network.jpg      earlier hero (circuit board), still used on Services and Government
code\blocks\                     Blocks.tsx and Blocks.module.css: how each block (hero, symptoms, steps, cardGrid, ...) renders
code\lib\                        types.ts (block shapes) and page-helpers.tsx (page metadata)

To work on it independently
 - Edit content\semantic-modeling.json and the images here.
 - To put your changes on the site, copy the JSON back to the live location above and the images to web\public\images\.
 - The block code is shared by every page, so change the copies in code\ only as a reference or a starting point.
