"""Rebuild src/assets/fonts/cs-serif-*.woff2 from Adobe's Source Serif 4 variable fonts.

Needs: pip install fonttools brotli
Download SourceSerif4Variable-Roman.ttf.woff2 and SourceSerif4Variable-Italic.ttf.woff2
from the release branch of github.com/adobe-fonts/source-serif (WOFF2/VAR), save them in
the current directory as Roman.otf.woff2 and Italic.otf.woff2, and run this script there.
The Open Font License reserves the name "Source", so the subset is renamed.
"""
import subprocess
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
U="U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2018-201A,U+201C-201E,U+2020-2022,U+2026,U+2030,U+2032-2033,U+2039-203A,U+2044,U+2070,U+2074-2079,U+2080-2089,U+20AC,U+2122,U+2190-2193,U+2248,U+2260,U+2264-2265,U+00B2-00B3"
for f,style in (("Roman","Regular"),("Italic","Italic")):
    t=TTFont(f+".otf.woff2")
    t=instancer.instantiateVariableFont(t,{"wght":(400,400,600),"opsz": (14, 20, 60)})
    for n in t['name'].names:
        s=n.toUnicode()
        if 'Source' in s and n.nameID not in (0,7,13,14):
            t['name'].setName(s.replace('Source Serif 4 Variable','Common Sense Serif').replace('Source Serif 4','Common Sense Serif').replace('SourceSerif4Variable','CommonSenseSerif').replace('SourceSerif4','CommonSenseSerif').replace('Source','CommonSense'),n.nameID,n.platformID,n.platEncID,n.langID)
    t.flavor=None; t.save(f+".ttf")
    subprocess.check_call(["pyftsubset",f+".ttf","--unicodes="+U,"--layout-features=kern,mark,mkmk,ccmp,locl,liga,onum,lnum,pnum,tnum,smcp,c2sc,sups,case,frac,numr,dnom","--flavor=woff2","--output-file=cs-serif-"+f.lower()+".woff2","--name-IDs=*"])
