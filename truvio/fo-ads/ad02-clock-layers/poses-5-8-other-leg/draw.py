from PIL import Image, ImageDraw
BG=(230,232,252);FAR=(150,150,165);NEAR=(95,95,112);BUN=(250,250,250)
def limb(d,pts,w,c):
    d.line(pts,fill=c,width=w,joint='curve')
    for p in pts: d.ellipse((p[0]-w/2,p[1]-w/2,p[0]+w/2,p[1]+w/2),fill=c)
def shoe(d,heel,toe,c):
    d.line([heel,toe],fill=c,width=48)
    for p in (heel,toe): d.ellipse((p[0]-24,p[1]-24,p[0]+24,p[1]+24),fill=c)
def fig(legs_far,legs_near,arm_free,name):
    im=Image.new('RGB',(1856,2304),BG);d=ImageDraw.Draw(im)
    # far leg, free arm (far side), torso, near leg, bundle arm
    limb(d,legs_far[0],78,FAR);shoe(d,*legs_far[1],FAR)
    limb(d,arm_free,52,FAR)
    d.polygon([(930,1080),(1040,1100),(1130,820),(1010,790)],fill=NEAR)
    d.ellipse((1070,650,1190,790),fill=NEAR)
    limb(d,legs_near[0],78,NEAR);shoe(d,*legs_near[1],NEAR)
    d.rectangle((850,890,1060,1050),fill=BUN)
    limb(d,[(1020,820),(950,960),(1030,1010)],52,NEAR)
    im.save(name)
hip=(980,1060)
# pose 5: same outline as pose 1, near leg now the back one, free arm swung back behind hip
backleg=([hip,(890,1260),(690,1240)],((660,1250),(630,1330)))
frontleg=([hip,(1100,1220),(1030,1410)],((980,1452),(1120,1462)))
fig(frontleg,backleg,[(1090,850),(1000,990),(900,1080)],'guide_pose5.png')
# pose 6: passing. far leg planted straight, near leg swings through, knee forward, foot tucked behind
planted=([hip,(1010,1250),(1000,1420)],((960,1458),(1100,1462)))
swing=([hip,(1090,1230),(930,1340)],((880,1320),(900,1380)))
fig(planted,swing,[(1090,850),(1190,940),(1290,880)],'guide_pose6.png')
