/**
 * Standalone HTML -> Markdown converter, including Markdown/GFM sources with
 * embedded raw HTML.
 *
 * This is a dependency-free JavaScript port of the site's original
 * `convertHtmlToMarkdown` implementation. It includes a small HTML tokenizer,
 * tree builder and entity decoder, so it does not need a browser DOM, BOM,
 * `window`, `document`, `DOMParser` or `Node` globals.
 *
 * Public API (unchanged):
 *   convertHtmlToMarkdown(markdownOrHtml: string): string
 */

// ---------------------------------------------------------------------------
// HTML5 named character references
// ---------------------------------------------------------------------------

// Generated from Python's html.entities.html5 table. Both the semicolon and
// the legacy semicolon-less spellings are included so that the longest-match
// rules used by HTML parsers can be followed.
const NAMED_ENTITIES = {"AElig":"Æ","AElig;":"Æ","AMP":"&","AMP;":"&","Aacute":"Á","Aacute;":"Á","Abreve;":"Ă","Acirc":"Â","Acirc;":"Â","Acy;":"А","Afr;":"𝔄","Agrave":"À","Agrave;":"À","Alpha;":"Α","Amacr;":"Ā","And;":"⩓","Aogon;":"Ą","Aopf;":"𝔸","ApplyFunction;":"⁡","Aring":"Å","Aring;":"Å","Ascr;":"𝒜","Assign;":"≔","Atilde":"Ã","Atilde;":"Ã","Auml":"Ä","Auml;":"Ä","Backslash;":"∖","Barv;":"⫧","Barwed;":"⌆","Bcy;":"Б","Because;":"∵","Bernoullis;":"ℬ","Beta;":"Β","Bfr;":"𝔅","Bopf;":"𝔹","Breve;":"˘","Bscr;":"ℬ","Bumpeq;":"≎","CHcy;":"Ч","COPY":"©","COPY;":"©","Cacute;":"Ć","Cap;":"⋒","CapitalDifferentialD;":"ⅅ","Cayleys;":"ℭ","Ccaron;":"Č","Ccedil":"Ç","Ccedil;":"Ç","Ccirc;":"Ĉ","Cconint;":"∰","Cdot;":"Ċ","Cedilla;":"¸","CenterDot;":"·","Cfr;":"ℭ","Chi;":"Χ","CircleDot;":"⊙","CircleMinus;":"⊖","CirclePlus;":"⊕","CircleTimes;":"⊗","ClockwiseContourIntegral;":"∲","CloseCurlyDoubleQuote;":"”","CloseCurlyQuote;":"’","Colon;":"∷","Colone;":"⩴","Congruent;":"≡","Conint;":"∯","ContourIntegral;":"∮","Copf;":"ℂ","Coproduct;":"∐","CounterClockwiseContourIntegral;":"∳","Cross;":"⨯","Cscr;":"𝒞","Cup;":"⋓","CupCap;":"≍","DD;":"ⅅ","DDotrahd;":"⤑","DJcy;":"Ђ","DScy;":"Ѕ","DZcy;":"Џ","Dagger;":"‡","Darr;":"↡","Dashv;":"⫤","Dcaron;":"Ď","Dcy;":"Д","Del;":"∇","Delta;":"Δ","Dfr;":"𝔇","DiacriticalAcute;":"´","DiacriticalDot;":"˙","DiacriticalDoubleAcute;":"˝","DiacriticalGrave;":"`","DiacriticalTilde;":"˜","Diamond;":"⋄","DifferentialD;":"ⅆ","Dopf;":"𝔻","Dot;":"¨","DotDot;":"⃜","DotEqual;":"≐","DoubleContourIntegral;":"∯","DoubleDot;":"¨","DoubleDownArrow;":"⇓","DoubleLeftArrow;":"⇐","DoubleLeftRightArrow;":"⇔","DoubleLeftTee;":"⫤","DoubleLongLeftArrow;":"⟸","DoubleLongLeftRightArrow;":"⟺","DoubleLongRightArrow;":"⟹","DoubleRightArrow;":"⇒","DoubleRightTee;":"⊨","DoubleUpArrow;":"⇑","DoubleUpDownArrow;":"⇕","DoubleVerticalBar;":"∥","DownArrow;":"↓","DownArrowBar;":"⤓","DownArrowUpArrow;":"⇵","DownBreve;":"̑","DownLeftRightVector;":"⥐","DownLeftTeeVector;":"⥞","DownLeftVector;":"↽","DownLeftVectorBar;":"⥖","DownRightTeeVector;":"⥟","DownRightVector;":"⇁","DownRightVectorBar;":"⥗","DownTee;":"⊤","DownTeeArrow;":"↧","Downarrow;":"⇓","Dscr;":"𝒟","Dstrok;":"Đ","ENG;":"Ŋ","ETH":"Ð","ETH;":"Ð","Eacute":"É","Eacute;":"É","Ecaron;":"Ě","Ecirc":"Ê","Ecirc;":"Ê","Ecy;":"Э","Edot;":"Ė","Efr;":"𝔈","Egrave":"È","Egrave;":"È","Element;":"∈","Emacr;":"Ē","EmptySmallSquare;":"◻","EmptyVerySmallSquare;":"▫","Eogon;":"Ę","Eopf;":"𝔼","Epsilon;":"Ε","Equal;":"⩵","EqualTilde;":"≂","Equilibrium;":"⇌","Escr;":"ℰ","Esim;":"⩳","Eta;":"Η","Euml":"Ë","Euml;":"Ë","Exists;":"∃","ExponentialE;":"ⅇ","Fcy;":"Ф","Ffr;":"𝔉","FilledSmallSquare;":"◼","FilledVerySmallSquare;":"▪","Fopf;":"𝔽","ForAll;":"∀","Fouriertrf;":"ℱ","Fscr;":"ℱ","GJcy;":"Ѓ","GT":">","GT;":">","Gamma;":"Γ","Gammad;":"Ϝ","Gbreve;":"Ğ","Gcedil;":"Ģ","Gcirc;":"Ĝ","Gcy;":"Г","Gdot;":"Ġ","Gfr;":"𝔊","Gg;":"⋙","Gopf;":"𝔾","GreaterEqual;":"≥","GreaterEqualLess;":"⋛","GreaterFullEqual;":"≧","GreaterGreater;":"⪢","GreaterLess;":"≷","GreaterSlantEqual;":"⩾","GreaterTilde;":"≳","Gscr;":"𝒢","Gt;":"≫","HARDcy;":"Ъ","Hacek;":"ˇ","Hat;":"^","Hcirc;":"Ĥ","Hfr;":"ℌ","HilbertSpace;":"ℋ","Hopf;":"ℍ","HorizontalLine;":"─","Hscr;":"ℋ","Hstrok;":"Ħ","HumpDownHump;":"≎","HumpEqual;":"≏","IEcy;":"Е","IJlig;":"Ĳ","IOcy;":"Ё","Iacute":"Í","Iacute;":"Í","Icirc":"Î","Icirc;":"Î","Icy;":"И","Idot;":"İ","Ifr;":"ℑ","Igrave":"Ì","Igrave;":"Ì","Im;":"ℑ","Imacr;":"Ī","ImaginaryI;":"ⅈ","Implies;":"⇒","Int;":"∬","Integral;":"∫","Intersection;":"⋂","InvisibleComma;":"⁣","InvisibleTimes;":"⁢","Iogon;":"Į","Iopf;":"𝕀","Iota;":"Ι","Iscr;":"ℐ","Itilde;":"Ĩ","Iukcy;":"І","Iuml":"Ï","Iuml;":"Ï","Jcirc;":"Ĵ","Jcy;":"Й","Jfr;":"𝔍","Jopf;":"𝕁","Jscr;":"𝒥","Jsercy;":"Ј","Jukcy;":"Є","KHcy;":"Х","KJcy;":"Ќ","Kappa;":"Κ","Kcedil;":"Ķ","Kcy;":"К","Kfr;":"𝔎","Kopf;":"𝕂","Kscr;":"𝒦","LJcy;":"Љ","LT":"<","LT;":"<","Lacute;":"Ĺ","Lambda;":"Λ","Lang;":"⟪","Laplacetrf;":"ℒ","Larr;":"↞","Lcaron;":"Ľ","Lcedil;":"Ļ","Lcy;":"Л","LeftAngleBracket;":"⟨","LeftArrow;":"←","LeftArrowBar;":"⇤","LeftArrowRightArrow;":"⇆","LeftCeiling;":"⌈","LeftDoubleBracket;":"⟦","LeftDownTeeVector;":"⥡","LeftDownVector;":"⇃","LeftDownVectorBar;":"⥙","LeftFloor;":"⌊","LeftRightArrow;":"↔","LeftRightVector;":"⥎","LeftTee;":"⊣","LeftTeeArrow;":"↤","LeftTeeVector;":"⥚","LeftTriangle;":"⊲","LeftTriangleBar;":"⧏","LeftTriangleEqual;":"⊴","LeftUpDownVector;":"⥑","LeftUpTeeVector;":"⥠","LeftUpVector;":"↿","LeftUpVectorBar;":"⥘","LeftVector;":"↼","LeftVectorBar;":"⥒","Leftarrow;":"⇐","Leftrightarrow;":"⇔","LessEqualGreater;":"⋚","LessFullEqual;":"≦","LessGreater;":"≶","LessLess;":"⪡","LessSlantEqual;":"⩽","LessTilde;":"≲","Lfr;":"𝔏","Ll;":"⋘","Lleftarrow;":"⇚","Lmidot;":"Ŀ","LongLeftArrow;":"⟵","LongLeftRightArrow;":"⟷","LongRightArrow;":"⟶","Longleftarrow;":"⟸","Longleftrightarrow;":"⟺","Longrightarrow;":"⟹","Lopf;":"𝕃","LowerLeftArrow;":"↙","LowerRightArrow;":"↘","Lscr;":"ℒ","Lsh;":"↰","Lstrok;":"Ł","Lt;":"≪","Map;":"⤅","Mcy;":"М","MediumSpace;":" ","Mellintrf;":"ℳ","Mfr;":"𝔐","MinusPlus;":"∓","Mopf;":"𝕄","Mscr;":"ℳ","Mu;":"Μ","NJcy;":"Њ","Nacute;":"Ń","Ncaron;":"Ň","Ncedil;":"Ņ","Ncy;":"Н","NegativeMediumSpace;":"​","NegativeThickSpace;":"​","NegativeThinSpace;":"​","NegativeVeryThinSpace;":"​","NestedGreaterGreater;":"≫","NestedLessLess;":"≪","NewLine;":"\n","Nfr;":"𝔑","NoBreak;":"⁠","NonBreakingSpace;":" ","Nopf;":"ℕ","Not;":"⫬","NotCongruent;":"≢","NotCupCap;":"≭","NotDoubleVerticalBar;":"∦","NotElement;":"∉","NotEqual;":"≠","NotEqualTilde;":"≂̸","NotExists;":"∄","NotGreater;":"≯","NotGreaterEqual;":"≱","NotGreaterFullEqual;":"≧̸","NotGreaterGreater;":"≫̸","NotGreaterLess;":"≹","NotGreaterSlantEqual;":"⩾̸","NotGreaterTilde;":"≵","NotHumpDownHump;":"≎̸","NotHumpEqual;":"≏̸","NotLeftTriangle;":"⋪","NotLeftTriangleBar;":"⧏̸","NotLeftTriangleEqual;":"⋬","NotLess;":"≮","NotLessEqual;":"≰","NotLessGreater;":"≸","NotLessLess;":"≪̸","NotLessSlantEqual;":"⩽̸","NotLessTilde;":"≴","NotNestedGreaterGreater;":"⪢̸","NotNestedLessLess;":"⪡̸","NotPrecedes;":"⊀","NotPrecedesEqual;":"⪯̸","NotPrecedesSlantEqual;":"⋠","NotReverseElement;":"∌","NotRightTriangle;":"⋫","NotRightTriangleBar;":"⧐̸","NotRightTriangleEqual;":"⋭","NotSquareSubset;":"⊏̸","NotSquareSubsetEqual;":"⋢","NotSquareSuperset;":"⊐̸","NotSquareSupersetEqual;":"⋣","NotSubset;":"⊂⃒","NotSubsetEqual;":"⊈","NotSucceeds;":"⊁","NotSucceedsEqual;":"⪰̸","NotSucceedsSlantEqual;":"⋡","NotSucceedsTilde;":"≿̸","NotSuperset;":"⊃⃒","NotSupersetEqual;":"⊉","NotTilde;":"≁","NotTildeEqual;":"≄","NotTildeFullEqual;":"≇","NotTildeTilde;":"≉","NotVerticalBar;":"∤","Nscr;":"𝒩","Ntilde":"Ñ","Ntilde;":"Ñ","Nu;":"Ν","OElig;":"Œ","Oacute":"Ó","Oacute;":"Ó","Ocirc":"Ô","Ocirc;":"Ô","Ocy;":"О","Odblac;":"Ő","Ofr;":"𝔒","Ograve":"Ò","Ograve;":"Ò","Omacr;":"Ō","Omega;":"Ω","Omicron;":"Ο","Oopf;":"𝕆","OpenCurlyDoubleQuote;":"“","OpenCurlyQuote;":"‘","Or;":"⩔","Oscr;":"𝒪","Oslash":"Ø","Oslash;":"Ø","Otilde":"Õ","Otilde;":"Õ","Otimes;":"⨷","Ouml":"Ö","Ouml;":"Ö","OverBar;":"‾","OverBrace;":"⏞","OverBracket;":"⎴","OverParenthesis;":"⏜","PartialD;":"∂","Pcy;":"П","Pfr;":"𝔓","Phi;":"Φ","Pi;":"Π","PlusMinus;":"±","Poincareplane;":"ℌ","Popf;":"ℙ","Pr;":"⪻","Precedes;":"≺","PrecedesEqual;":"⪯","PrecedesSlantEqual;":"≼","PrecedesTilde;":"≾","Prime;":"″","Product;":"∏","Proportion;":"∷","Proportional;":"∝","Pscr;":"𝒫","Psi;":"Ψ","QUOT":"\"","QUOT;":"\"","Qfr;":"𝔔","Qopf;":"ℚ","Qscr;":"𝒬","RBarr;":"⤐","REG":"®","REG;":"®","Racute;":"Ŕ","Rang;":"⟫","Rarr;":"↠","Rarrtl;":"⤖","Rcaron;":"Ř","Rcedil;":"Ŗ","Rcy;":"Р","Re;":"ℜ","ReverseElement;":"∋","ReverseEquilibrium;":"⇋","ReverseUpEquilibrium;":"⥯","Rfr;":"ℜ","Rho;":"Ρ","RightAngleBracket;":"⟩","RightArrow;":"→","RightArrowBar;":"⇥","RightArrowLeftArrow;":"⇄","RightCeiling;":"⌉","RightDoubleBracket;":"⟧","RightDownTeeVector;":"⥝","RightDownVector;":"⇂","RightDownVectorBar;":"⥕","RightFloor;":"⌋","RightTee;":"⊢","RightTeeArrow;":"↦","RightTeeVector;":"⥛","RightTriangle;":"⊳","RightTriangleBar;":"⧐","RightTriangleEqual;":"⊵","RightUpDownVector;":"⥏","RightUpTeeVector;":"⥜","RightUpVector;":"↾","RightUpVectorBar;":"⥔","RightVector;":"⇀","RightVectorBar;":"⥓","Rightarrow;":"⇒","Ropf;":"ℝ","RoundImplies;":"⥰","Rrightarrow;":"⇛","Rscr;":"ℛ","Rsh;":"↱","RuleDelayed;":"⧴","SHCHcy;":"Щ","SHcy;":"Ш","SOFTcy;":"Ь","Sacute;":"Ś","Sc;":"⪼","Scaron;":"Š","Scedil;":"Ş","Scirc;":"Ŝ","Scy;":"С","Sfr;":"𝔖","ShortDownArrow;":"↓","ShortLeftArrow;":"←","ShortRightArrow;":"→","ShortUpArrow;":"↑","Sigma;":"Σ","SmallCircle;":"∘","Sopf;":"𝕊","Sqrt;":"√","Square;":"□","SquareIntersection;":"⊓","SquareSubset;":"⊏","SquareSubsetEqual;":"⊑","SquareSuperset;":"⊐","SquareSupersetEqual;":"⊒","SquareUnion;":"⊔","Sscr;":"𝒮","Star;":"⋆","Sub;":"⋐","Subset;":"⋐","SubsetEqual;":"⊆","Succeeds;":"≻","SucceedsEqual;":"⪰","SucceedsSlantEqual;":"≽","SucceedsTilde;":"≿","SuchThat;":"∋","Sum;":"∑","Sup;":"⋑","Superset;":"⊃","SupersetEqual;":"⊇","Supset;":"⋑","THORN":"Þ","THORN;":"Þ","TRADE;":"™","TSHcy;":"Ћ","TScy;":"Ц","Tab;":"\t","Tau;":"Τ","Tcaron;":"Ť","Tcedil;":"Ţ","Tcy;":"Т","Tfr;":"𝔗","Therefore;":"∴","Theta;":"Θ","ThickSpace;":"  ","ThinSpace;":" ","Tilde;":"∼","TildeEqual;":"≃","TildeFullEqual;":"≅","TildeTilde;":"≈","Topf;":"𝕋","TripleDot;":"⃛","Tscr;":"𝒯","Tstrok;":"Ŧ","Uacute":"Ú","Uacute;":"Ú","Uarr;":"↟","Uarrocir;":"⥉","Ubrcy;":"Ў","Ubreve;":"Ŭ","Ucirc":"Û","Ucirc;":"Û","Ucy;":"У","Udblac;":"Ű","Ufr;":"𝔘","Ugrave":"Ù","Ugrave;":"Ù","Umacr;":"Ū","UnderBar;":"_","UnderBrace;":"⏟","UnderBracket;":"⎵","UnderParenthesis;":"⏝","Union;":"⋃","UnionPlus;":"⊎","Uogon;":"Ų","Uopf;":"𝕌","UpArrow;":"↑","UpArrowBar;":"⤒","UpArrowDownArrow;":"⇅","UpDownArrow;":"↕","UpEquilibrium;":"⥮","UpTee;":"⊥","UpTeeArrow;":"↥","Uparrow;":"⇑","Updownarrow;":"⇕","UpperLeftArrow;":"↖","UpperRightArrow;":"↗","Upsi;":"ϒ","Upsilon;":"Υ","Uring;":"Ů","Uscr;":"𝒰","Utilde;":"Ũ","Uuml":"Ü","Uuml;":"Ü","VDash;":"⊫","Vbar;":"⫫","Vcy;":"В","Vdash;":"⊩","Vdashl;":"⫦","Vee;":"⋁","Verbar;":"‖","Vert;":"‖","VerticalBar;":"∣","VerticalLine;":"|","VerticalSeparator;":"❘","VerticalTilde;":"≀","VeryThinSpace;":" ","Vfr;":"𝔙","Vopf;":"𝕍","Vscr;":"𝒱","Vvdash;":"⊪","Wcirc;":"Ŵ","Wedge;":"⋀","Wfr;":"𝔚","Wopf;":"𝕎","Wscr;":"𝒲","Xfr;":"𝔛","Xi;":"Ξ","Xopf;":"𝕏","Xscr;":"𝒳","YAcy;":"Я","YIcy;":"Ї","YUcy;":"Ю","Yacute":"Ý","Yacute;":"Ý","Ycirc;":"Ŷ","Ycy;":"Ы","Yfr;":"𝔜","Yopf;":"𝕐","Yscr;":"𝒴","Yuml;":"Ÿ","ZHcy;":"Ж","Zacute;":"Ź","Zcaron;":"Ž","Zcy;":"З","Zdot;":"Ż","ZeroWidthSpace;":"​","Zeta;":"Ζ","Zfr;":"ℨ","Zopf;":"ℤ","Zscr;":"𝒵","aacute":"á","aacute;":"á","abreve;":"ă","ac;":"∾","acE;":"∾̳","acd;":"∿","acirc":"â","acirc;":"â","acute":"´","acute;":"´","acy;":"а","aelig":"æ","aelig;":"æ","af;":"⁡","afr;":"𝔞","agrave":"à","agrave;":"à","alefsym;":"ℵ","aleph;":"ℵ","alpha;":"α","amacr;":"ā","amalg;":"⨿","amp":"&","amp;":"&","and;":"∧","andand;":"⩕","andd;":"⩜","andslope;":"⩘","andv;":"⩚","ang;":"∠","ange;":"⦤","angle;":"∠","angmsd;":"∡","angmsdaa;":"⦨","angmsdab;":"⦩","angmsdac;":"⦪","angmsdad;":"⦫","angmsdae;":"⦬","angmsdaf;":"⦭","angmsdag;":"⦮","angmsdah;":"⦯","angrt;":"∟","angrtvb;":"⊾","angrtvbd;":"⦝","angsph;":"∢","angst;":"Å","angzarr;":"⍼","aogon;":"ą","aopf;":"𝕒","ap;":"≈","apE;":"⩰","apacir;":"⩯","ape;":"≊","apid;":"≋","apos;":"'","approx;":"≈","approxeq;":"≊","aring":"å","aring;":"å","ascr;":"𝒶","ast;":"*","asymp;":"≈","asympeq;":"≍","atilde":"ã","atilde;":"ã","auml":"ä","auml;":"ä","awconint;":"∳","awint;":"⨑","bNot;":"⫭","backcong;":"≌","backepsilon;":"϶","backprime;":"‵","backsim;":"∽","backsimeq;":"⋍","barvee;":"⊽","barwed;":"⌅","barwedge;":"⌅","bbrk;":"⎵","bbrktbrk;":"⎶","bcong;":"≌","bcy;":"б","bdquo;":"„","becaus;":"∵","because;":"∵","bemptyv;":"⦰","bepsi;":"϶","bernou;":"ℬ","beta;":"β","beth;":"ℶ","between;":"≬","bfr;":"𝔟","bigcap;":"⋂","bigcirc;":"◯","bigcup;":"⋃","bigodot;":"⨀","bigoplus;":"⨁","bigotimes;":"⨂","bigsqcup;":"⨆","bigstar;":"★","bigtriangledown;":"▽","bigtriangleup;":"△","biguplus;":"⨄","bigvee;":"⋁","bigwedge;":"⋀","bkarow;":"⤍","blacklozenge;":"⧫","blacksquare;":"▪","blacktriangle;":"▴","blacktriangledown;":"▾","blacktriangleleft;":"◂","blacktriangleright;":"▸","blank;":"␣","blk12;":"▒","blk14;":"░","blk34;":"▓","block;":"█","bne;":"=⃥","bnequiv;":"≡⃥","bnot;":"⌐","bopf;":"𝕓","bot;":"⊥","bottom;":"⊥","bowtie;":"⋈","boxDL;":"╗","boxDR;":"╔","boxDl;":"╖","boxDr;":"╓","boxH;":"═","boxHD;":"╦","boxHU;":"╩","boxHd;":"╤","boxHu;":"╧","boxUL;":"╝","boxUR;":"╚","boxUl;":"╜","boxUr;":"╙","boxV;":"║","boxVH;":"╬","boxVL;":"╣","boxVR;":"╠","boxVh;":"╫","boxVl;":"╢","boxVr;":"╟","boxbox;":"⧉","boxdL;":"╕","boxdR;":"╒","boxdl;":"┐","boxdr;":"┌","boxh;":"─","boxhD;":"╥","boxhU;":"╨","boxhd;":"┬","boxhu;":"┴","boxminus;":"⊟","boxplus;":"⊞","boxtimes;":"⊠","boxuL;":"╛","boxuR;":"╘","boxul;":"┘","boxur;":"└","boxv;":"│","boxvH;":"╪","boxvL;":"╡","boxvR;":"╞","boxvh;":"┼","boxvl;":"┤","boxvr;":"├","bprime;":"‵","breve;":"˘","brvbar":"¦","brvbar;":"¦","bscr;":"𝒷","bsemi;":"⁏","bsim;":"∽","bsime;":"⋍","bsol;":"\\","bsolb;":"⧅","bsolhsub;":"⟈","bull;":"•","bullet;":"•","bump;":"≎","bumpE;":"⪮","bumpe;":"≏","bumpeq;":"≏","cacute;":"ć","cap;":"∩","capand;":"⩄","capbrcup;":"⩉","capcap;":"⩋","capcup;":"⩇","capdot;":"⩀","caps;":"∩︀","caret;":"⁁","caron;":"ˇ","ccaps;":"⩍","ccaron;":"č","ccedil":"ç","ccedil;":"ç","ccirc;":"ĉ","ccups;":"⩌","ccupssm;":"⩐","cdot;":"ċ","cedil":"¸","cedil;":"¸","cemptyv;":"⦲","cent":"¢","cent;":"¢","centerdot;":"·","cfr;":"𝔠","chcy;":"ч","check;":"✓","checkmark;":"✓","chi;":"χ","cir;":"○","cirE;":"⧃","circ;":"ˆ","circeq;":"≗","circlearrowleft;":"↺","circlearrowright;":"↻","circledR;":"®","circledS;":"Ⓢ","circledast;":"⊛","circledcirc;":"⊚","circleddash;":"⊝","cire;":"≗","cirfnint;":"⨐","cirmid;":"⫯","cirscir;":"⧂","clubs;":"♣","clubsuit;":"♣","colon;":":","colone;":"≔","coloneq;":"≔","comma;":",","commat;":"@","comp;":"∁","compfn;":"∘","complement;":"∁","complexes;":"ℂ","cong;":"≅","congdot;":"⩭","conint;":"∮","copf;":"𝕔","coprod;":"∐","copy":"©","copy;":"©","copysr;":"℗","crarr;":"↵","cross;":"✗","cscr;":"𝒸","csub;":"⫏","csube;":"⫑","csup;":"⫐","csupe;":"⫒","ctdot;":"⋯","cudarrl;":"⤸","cudarrr;":"⤵","cuepr;":"⋞","cuesc;":"⋟","cularr;":"↶","cularrp;":"⤽","cup;":"∪","cupbrcap;":"⩈","cupcap;":"⩆","cupcup;":"⩊","cupdot;":"⊍","cupor;":"⩅","cups;":"∪︀","curarr;":"↷","curarrm;":"⤼","curlyeqprec;":"⋞","curlyeqsucc;":"⋟","curlyvee;":"⋎","curlywedge;":"⋏","curren":"¤","curren;":"¤","curvearrowleft;":"↶","curvearrowright;":"↷","cuvee;":"⋎","cuwed;":"⋏","cwconint;":"∲","cwint;":"∱","cylcty;":"⌭","dArr;":"⇓","dHar;":"⥥","dagger;":"†","daleth;":"ℸ","darr;":"↓","dash;":"‐","dashv;":"⊣","dbkarow;":"⤏","dblac;":"˝","dcaron;":"ď","dcy;":"д","dd;":"ⅆ","ddagger;":"‡","ddarr;":"⇊","ddotseq;":"⩷","deg":"°","deg;":"°","delta;":"δ","demptyv;":"⦱","dfisht;":"⥿","dfr;":"𝔡","dharl;":"⇃","dharr;":"⇂","diam;":"⋄","diamond;":"⋄","diamondsuit;":"♦","diams;":"♦","die;":"¨","digamma;":"ϝ","disin;":"⋲","div;":"÷","divide":"÷","divide;":"÷","divideontimes;":"⋇","divonx;":"⋇","djcy;":"ђ","dlcorn;":"⌞","dlcrop;":"⌍","dollar;":"$","dopf;":"𝕕","dot;":"˙","doteq;":"≐","doteqdot;":"≑","dotminus;":"∸","dotplus;":"∔","dotsquare;":"⊡","doublebarwedge;":"⌆","downarrow;":"↓","downdownarrows;":"⇊","downharpoonleft;":"⇃","downharpoonright;":"⇂","drbkarow;":"⤐","drcorn;":"⌟","drcrop;":"⌌","dscr;":"𝒹","dscy;":"ѕ","dsol;":"⧶","dstrok;":"đ","dtdot;":"⋱","dtri;":"▿","dtrif;":"▾","duarr;":"⇵","duhar;":"⥯","dwangle;":"⦦","dzcy;":"џ","dzigrarr;":"⟿","eDDot;":"⩷","eDot;":"≑","eacute":"é","eacute;":"é","easter;":"⩮","ecaron;":"ě","ecir;":"≖","ecirc":"ê","ecirc;":"ê","ecolon;":"≕","ecy;":"э","edot;":"ė","ee;":"ⅇ","efDot;":"≒","efr;":"𝔢","eg;":"⪚","egrave":"è","egrave;":"è","egs;":"⪖","egsdot;":"⪘","el;":"⪙","elinters;":"⏧","ell;":"ℓ","els;":"⪕","elsdot;":"⪗","emacr;":"ē","empty;":"∅","emptyset;":"∅","emptyv;":"∅","emsp13;":" ","emsp14;":" ","emsp;":" ","eng;":"ŋ","ensp;":" ","eogon;":"ę","eopf;":"𝕖","epar;":"⋕","eparsl;":"⧣","eplus;":"⩱","epsi;":"ε","epsilon;":"ε","epsiv;":"ϵ","eqcirc;":"≖","eqcolon;":"≕","eqsim;":"≂","eqslantgtr;":"⪖","eqslantless;":"⪕","equals;":"=","equest;":"≟","equiv;":"≡","equivDD;":"⩸","eqvparsl;":"⧥","erDot;":"≓","erarr;":"⥱","escr;":"ℯ","esdot;":"≐","esim;":"≂","eta;":"η","eth":"ð","eth;":"ð","euml":"ë","euml;":"ë","euro;":"€","excl;":"!","exist;":"∃","expectation;":"ℰ","exponentiale;":"ⅇ","fallingdotseq;":"≒","fcy;":"ф","female;":"♀","ffilig;":"ﬃ","fflig;":"ﬀ","ffllig;":"ﬄ","ffr;":"𝔣","filig;":"ﬁ","fjlig;":"fj","flat;":"♭","fllig;":"ﬂ","fltns;":"▱","fnof;":"ƒ","fopf;":"𝕗","forall;":"∀","fork;":"⋔","forkv;":"⫙","fpartint;":"⨍","frac12":"½","frac12;":"½","frac13;":"⅓","frac14":"¼","frac14;":"¼","frac15;":"⅕","frac16;":"⅙","frac18;":"⅛","frac23;":"⅔","frac25;":"⅖","frac34":"¾","frac34;":"¾","frac35;":"⅗","frac38;":"⅜","frac45;":"⅘","frac56;":"⅚","frac58;":"⅝","frac78;":"⅞","frasl;":"⁄","frown;":"⌢","fscr;":"𝒻","gE;":"≧","gEl;":"⪌","gacute;":"ǵ","gamma;":"γ","gammad;":"ϝ","gap;":"⪆","gbreve;":"ğ","gcirc;":"ĝ","gcy;":"г","gdot;":"ġ","ge;":"≥","gel;":"⋛","geq;":"≥","geqq;":"≧","geqslant;":"⩾","ges;":"⩾","gescc;":"⪩","gesdot;":"⪀","gesdoto;":"⪂","gesdotol;":"⪄","gesl;":"⋛︀","gesles;":"⪔","gfr;":"𝔤","gg;":"≫","ggg;":"⋙","gimel;":"ℷ","gjcy;":"ѓ","gl;":"≷","glE;":"⪒","gla;":"⪥","glj;":"⪤","gnE;":"≩","gnap;":"⪊","gnapprox;":"⪊","gne;":"⪈","gneq;":"⪈","gneqq;":"≩","gnsim;":"⋧","gopf;":"𝕘","grave;":"`","gscr;":"ℊ","gsim;":"≳","gsime;":"⪎","gsiml;":"⪐","gt":">","gt;":">","gtcc;":"⪧","gtcir;":"⩺","gtdot;":"⋗","gtlPar;":"⦕","gtquest;":"⩼","gtrapprox;":"⪆","gtrarr;":"⥸","gtrdot;":"⋗","gtreqless;":"⋛","gtreqqless;":"⪌","gtrless;":"≷","gtrsim;":"≳","gvertneqq;":"≩︀","gvnE;":"≩︀","hArr;":"⇔","hairsp;":" ","half;":"½","hamilt;":"ℋ","hardcy;":"ъ","harr;":"↔","harrcir;":"⥈","harrw;":"↭","hbar;":"ℏ","hcirc;":"ĥ","hearts;":"♥","heartsuit;":"♥","hellip;":"…","hercon;":"⊹","hfr;":"𝔥","hksearow;":"⤥","hkswarow;":"⤦","hoarr;":"⇿","homtht;":"∻","hookleftarrow;":"↩","hookrightarrow;":"↪","hopf;":"𝕙","horbar;":"―","hscr;":"𝒽","hslash;":"ℏ","hstrok;":"ħ","hybull;":"⁃","hyphen;":"‐","iacute":"í","iacute;":"í","ic;":"⁣","icirc":"î","icirc;":"î","icy;":"и","iecy;":"е","iexcl":"¡","iexcl;":"¡","iff;":"⇔","ifr;":"𝔦","igrave":"ì","igrave;":"ì","ii;":"ⅈ","iiiint;":"⨌","iiint;":"∭","iinfin;":"⧜","iiota;":"℩","ijlig;":"ĳ","imacr;":"ī","image;":"ℑ","imagline;":"ℐ","imagpart;":"ℑ","imath;":"ı","imof;":"⊷","imped;":"Ƶ","in;":"∈","incare;":"℅","infin;":"∞","infintie;":"⧝","inodot;":"ı","int;":"∫","intcal;":"⊺","integers;":"ℤ","intercal;":"⊺","intlarhk;":"⨗","intprod;":"⨼","iocy;":"ё","iogon;":"į","iopf;":"𝕚","iota;":"ι","iprod;":"⨼","iquest":"¿","iquest;":"¿","iscr;":"𝒾","isin;":"∈","isinE;":"⋹","isindot;":"⋵","isins;":"⋴","isinsv;":"⋳","isinv;":"∈","it;":"⁢","itilde;":"ĩ","iukcy;":"і","iuml":"ï","iuml;":"ï","jcirc;":"ĵ","jcy;":"й","jfr;":"𝔧","jmath;":"ȷ","jopf;":"𝕛","jscr;":"𝒿","jsercy;":"ј","jukcy;":"є","kappa;":"κ","kappav;":"ϰ","kcedil;":"ķ","kcy;":"к","kfr;":"𝔨","kgreen;":"ĸ","khcy;":"х","kjcy;":"ќ","kopf;":"𝕜","kscr;":"𝓀","lAarr;":"⇚","lArr;":"⇐","lAtail;":"⤛","lBarr;":"⤎","lE;":"≦","lEg;":"⪋","lHar;":"⥢","lacute;":"ĺ","laemptyv;":"⦴","lagran;":"ℒ","lambda;":"λ","lang;":"⟨","langd;":"⦑","langle;":"⟨","lap;":"⪅","laquo":"«","laquo;":"«","larr;":"←","larrb;":"⇤","larrbfs;":"⤟","larrfs;":"⤝","larrhk;":"↩","larrlp;":"↫","larrpl;":"⤹","larrsim;":"⥳","larrtl;":"↢","lat;":"⪫","latail;":"⤙","late;":"⪭","lates;":"⪭︀","lbarr;":"⤌","lbbrk;":"❲","lbrace;":"{","lbrack;":"[","lbrke;":"⦋","lbrksld;":"⦏","lbrkslu;":"⦍","lcaron;":"ľ","lcedil;":"ļ","lceil;":"⌈","lcub;":"{","lcy;":"л","ldca;":"⤶","ldquo;":"“","ldquor;":"„","ldrdhar;":"⥧","ldrushar;":"⥋","ldsh;":"↲","le;":"≤","leftarrow;":"←","leftarrowtail;":"↢","leftharpoondown;":"↽","leftharpoonup;":"↼","leftleftarrows;":"⇇","leftrightarrow;":"↔","leftrightarrows;":"⇆","leftrightharpoons;":"⇋","leftrightsquigarrow;":"↭","leftthreetimes;":"⋋","leg;":"⋚","leq;":"≤","leqq;":"≦","leqslant;":"⩽","les;":"⩽","lescc;":"⪨","lesdot;":"⩿","lesdoto;":"⪁","lesdotor;":"⪃","lesg;":"⋚︀","lesges;":"⪓","lessapprox;":"⪅","lessdot;":"⋖","lesseqgtr;":"⋚","lesseqqgtr;":"⪋","lessgtr;":"≶","lesssim;":"≲","lfisht;":"⥼","lfloor;":"⌊","lfr;":"𝔩","lg;":"≶","lgE;":"⪑","lhard;":"↽","lharu;":"↼","lharul;":"⥪","lhblk;":"▄","ljcy;":"љ","ll;":"≪","llarr;":"⇇","llcorner;":"⌞","llhard;":"⥫","lltri;":"◺","lmidot;":"ŀ","lmoust;":"⎰","lmoustache;":"⎰","lnE;":"≨","lnap;":"⪉","lnapprox;":"⪉","lne;":"⪇","lneq;":"⪇","lneqq;":"≨","lnsim;":"⋦","loang;":"⟬","loarr;":"⇽","lobrk;":"⟦","longleftarrow;":"⟵","longleftrightarrow;":"⟷","longmapsto;":"⟼","longrightarrow;":"⟶","looparrowleft;":"↫","looparrowright;":"↬","lopar;":"⦅","lopf;":"𝕝","loplus;":"⨭","lotimes;":"⨴","lowast;":"∗","lowbar;":"_","loz;":"◊","lozenge;":"◊","lozf;":"⧫","lpar;":"(","lparlt;":"⦓","lrarr;":"⇆","lrcorner;":"⌟","lrhar;":"⇋","lrhard;":"⥭","lrm;":"‎","lrtri;":"⊿","lsaquo;":"‹","lscr;":"𝓁","lsh;":"↰","lsim;":"≲","lsime;":"⪍","lsimg;":"⪏","lsqb;":"[","lsquo;":"‘","lsquor;":"‚","lstrok;":"ł","lt":"<","lt;":"<","ltcc;":"⪦","ltcir;":"⩹","ltdot;":"⋖","lthree;":"⋋","ltimes;":"⋉","ltlarr;":"⥶","ltquest;":"⩻","ltrPar;":"⦖","ltri;":"◃","ltrie;":"⊴","ltrif;":"◂","lurdshar;":"⥊","luruhar;":"⥦","lvertneqq;":"≨︀","lvnE;":"≨︀","mDDot;":"∺","macr":"¯","macr;":"¯","male;":"♂","malt;":"✠","maltese;":"✠","map;":"↦","mapsto;":"↦","mapstodown;":"↧","mapstoleft;":"↤","mapstoup;":"↥","marker;":"▮","mcomma;":"⨩","mcy;":"м","mdash;":"—","measuredangle;":"∡","mfr;":"𝔪","mho;":"℧","micro":"µ","micro;":"µ","mid;":"∣","midast;":"*","midcir;":"⫰","middot":"·","middot;":"·","minus;":"−","minusb;":"⊟","minusd;":"∸","minusdu;":"⨪","mlcp;":"⫛","mldr;":"…","mnplus;":"∓","models;":"⊧","mopf;":"𝕞","mp;":"∓","mscr;":"𝓂","mstpos;":"∾","mu;":"μ","multimap;":"⊸","mumap;":"⊸","nGg;":"⋙̸","nGt;":"≫⃒","nGtv;":"≫̸","nLeftarrow;":"⇍","nLeftrightarrow;":"⇎","nLl;":"⋘̸","nLt;":"≪⃒","nLtv;":"≪̸","nRightarrow;":"⇏","nVDash;":"⊯","nVdash;":"⊮","nabla;":"∇","nacute;":"ń","nang;":"∠⃒","nap;":"≉","napE;":"⩰̸","napid;":"≋̸","napos;":"ŉ","napprox;":"≉","natur;":"♮","natural;":"♮","naturals;":"ℕ","nbsp":" ","nbsp;":" ","nbump;":"≎̸","nbumpe;":"≏̸","ncap;":"⩃","ncaron;":"ň","ncedil;":"ņ","ncong;":"≇","ncongdot;":"⩭̸","ncup;":"⩂","ncy;":"н","ndash;":"–","ne;":"≠","neArr;":"⇗","nearhk;":"⤤","nearr;":"↗","nearrow;":"↗","nedot;":"≐̸","nequiv;":"≢","nesear;":"⤨","nesim;":"≂̸","nexist;":"∄","nexists;":"∄","nfr;":"𝔫","ngE;":"≧̸","nge;":"≱","ngeq;":"≱","ngeqq;":"≧̸","ngeqslant;":"⩾̸","nges;":"⩾̸","ngsim;":"≵","ngt;":"≯","ngtr;":"≯","nhArr;":"⇎","nharr;":"↮","nhpar;":"⫲","ni;":"∋","nis;":"⋼","nisd;":"⋺","niv;":"∋","njcy;":"њ","nlArr;":"⇍","nlE;":"≦̸","nlarr;":"↚","nldr;":"‥","nle;":"≰","nleftarrow;":"↚","nleftrightarrow;":"↮","nleq;":"≰","nleqq;":"≦̸","nleqslant;":"⩽̸","nles;":"⩽̸","nless;":"≮","nlsim;":"≴","nlt;":"≮","nltri;":"⋪","nltrie;":"⋬","nmid;":"∤","nopf;":"𝕟","not":"¬","not;":"¬","notin;":"∉","notinE;":"⋹̸","notindot;":"⋵̸","notinva;":"∉","notinvb;":"⋷","notinvc;":"⋶","notni;":"∌","notniva;":"∌","notnivb;":"⋾","notnivc;":"⋽","npar;":"∦","nparallel;":"∦","nparsl;":"⫽⃥","npart;":"∂̸","npolint;":"⨔","npr;":"⊀","nprcue;":"⋠","npre;":"⪯̸","nprec;":"⊀","npreceq;":"⪯̸","nrArr;":"⇏","nrarr;":"↛","nrarrc;":"⤳̸","nrarrw;":"↝̸","nrightarrow;":"↛","nrtri;":"⋫","nrtrie;":"⋭","nsc;":"⊁","nsccue;":"⋡","nsce;":"⪰̸","nscr;":"𝓃","nshortmid;":"∤","nshortparallel;":"∦","nsim;":"≁","nsime;":"≄","nsimeq;":"≄","nsmid;":"∤","nspar;":"∦","nsqsube;":"⋢","nsqsupe;":"⋣","nsub;":"⊄","nsubE;":"⫅̸","nsube;":"⊈","nsubset;":"⊂⃒","nsubseteq;":"⊈","nsubseteqq;":"⫅̸","nsucc;":"⊁","nsucceq;":"⪰̸","nsup;":"⊅","nsupE;":"⫆̸","nsupe;":"⊉","nsupset;":"⊃⃒","nsupseteq;":"⊉","nsupseteqq;":"⫆̸","ntgl;":"≹","ntilde":"ñ","ntilde;":"ñ","ntlg;":"≸","ntriangleleft;":"⋪","ntrianglelefteq;":"⋬","ntriangleright;":"⋫","ntrianglerighteq;":"⋭","nu;":"ν","num;":"#","numero;":"№","numsp;":" ","nvDash;":"⊭","nvHarr;":"⤄","nvap;":"≍⃒","nvdash;":"⊬","nvge;":"≥⃒","nvgt;":">⃒","nvinfin;":"⧞","nvlArr;":"⤂","nvle;":"≤⃒","nvlt;":"<⃒","nvltrie;":"⊴⃒","nvrArr;":"⤃","nvrtrie;":"⊵⃒","nvsim;":"∼⃒","nwArr;":"⇖","nwarhk;":"⤣","nwarr;":"↖","nwarrow;":"↖","nwnear;":"⤧","oS;":"Ⓢ","oacute":"ó","oacute;":"ó","oast;":"⊛","ocir;":"⊚","ocirc":"ô","ocirc;":"ô","ocy;":"о","odash;":"⊝","odblac;":"ő","odiv;":"⨸","odot;":"⊙","odsold;":"⦼","oelig;":"œ","ofcir;":"⦿","ofr;":"𝔬","ogon;":"˛","ograve":"ò","ograve;":"ò","ogt;":"⧁","ohbar;":"⦵","ohm;":"Ω","oint;":"∮","olarr;":"↺","olcir;":"⦾","olcross;":"⦻","oline;":"‾","olt;":"⧀","omacr;":"ō","omega;":"ω","omicron;":"ο","omid;":"⦶","ominus;":"⊖","oopf;":"𝕠","opar;":"⦷","operp;":"⦹","oplus;":"⊕","or;":"∨","orarr;":"↻","ord;":"⩝","order;":"ℴ","orderof;":"ℴ","ordf":"ª","ordf;":"ª","ordm":"º","ordm;":"º","origof;":"⊶","oror;":"⩖","orslope;":"⩗","orv;":"⩛","oscr;":"ℴ","oslash":"ø","oslash;":"ø","osol;":"⊘","otilde":"õ","otilde;":"õ","otimes;":"⊗","otimesas;":"⨶","ouml":"ö","ouml;":"ö","ovbar;":"⌽","par;":"∥","para":"¶","para;":"¶","parallel;":"∥","parsim;":"⫳","parsl;":"⫽","part;":"∂","pcy;":"п","percnt;":"%","period;":".","permil;":"‰","perp;":"⊥","pertenk;":"‱","pfr;":"𝔭","phi;":"φ","phiv;":"ϕ","phmmat;":"ℳ","phone;":"☎","pi;":"π","pitchfork;":"⋔","piv;":"ϖ","planck;":"ℏ","planckh;":"ℎ","plankv;":"ℏ","plus;":"+","plusacir;":"⨣","plusb;":"⊞","pluscir;":"⨢","plusdo;":"∔","plusdu;":"⨥","pluse;":"⩲","plusmn":"±","plusmn;":"±","plussim;":"⨦","plustwo;":"⨧","pm;":"±","pointint;":"⨕","popf;":"𝕡","pound":"£","pound;":"£","pr;":"≺","prE;":"⪳","prap;":"⪷","prcue;":"≼","pre;":"⪯","prec;":"≺","precapprox;":"⪷","preccurlyeq;":"≼","preceq;":"⪯","precnapprox;":"⪹","precneqq;":"⪵","precnsim;":"⋨","precsim;":"≾","prime;":"′","primes;":"ℙ","prnE;":"⪵","prnap;":"⪹","prnsim;":"⋨","prod;":"∏","profalar;":"⌮","profline;":"⌒","profsurf;":"⌓","prop;":"∝","propto;":"∝","prsim;":"≾","prurel;":"⊰","pscr;":"𝓅","psi;":"ψ","puncsp;":" ","qfr;":"𝔮","qint;":"⨌","qopf;":"𝕢","qprime;":"⁗","qscr;":"𝓆","quaternions;":"ℍ","quatint;":"⨖","quest;":"?","questeq;":"≟","quot":"\"","quot;":"\"","rAarr;":"⇛","rArr;":"⇒","rAtail;":"⤜","rBarr;":"⤏","rHar;":"⥤","race;":"∽̱","racute;":"ŕ","radic;":"√","raemptyv;":"⦳","rang;":"⟩","rangd;":"⦒","range;":"⦥","rangle;":"⟩","raquo":"»","raquo;":"»","rarr;":"→","rarrap;":"⥵","rarrb;":"⇥","rarrbfs;":"⤠","rarrc;":"⤳","rarrfs;":"⤞","rarrhk;":"↪","rarrlp;":"↬","rarrpl;":"⥅","rarrsim;":"⥴","rarrtl;":"↣","rarrw;":"↝","ratail;":"⤚","ratio;":"∶","rationals;":"ℚ","rbarr;":"⤍","rbbrk;":"❳","rbrace;":"}","rbrack;":"]","rbrke;":"⦌","rbrksld;":"⦎","rbrkslu;":"⦐","rcaron;":"ř","rcedil;":"ŗ","rceil;":"⌉","rcub;":"}","rcy;":"р","rdca;":"⤷","rdldhar;":"⥩","rdquo;":"”","rdquor;":"”","rdsh;":"↳","real;":"ℜ","realine;":"ℛ","realpart;":"ℜ","reals;":"ℝ","rect;":"▭","reg":"®","reg;":"®","rfisht;":"⥽","rfloor;":"⌋","rfr;":"𝔯","rhard;":"⇁","rharu;":"⇀","rharul;":"⥬","rho;":"ρ","rhov;":"ϱ","rightarrow;":"→","rightarrowtail;":"↣","rightharpoondown;":"⇁","rightharpoonup;":"⇀","rightleftarrows;":"⇄","rightleftharpoons;":"⇌","rightrightarrows;":"⇉","rightsquigarrow;":"↝","rightthreetimes;":"⋌","ring;":"˚","risingdotseq;":"≓","rlarr;":"⇄","rlhar;":"⇌","rlm;":"‏","rmoust;":"⎱","rmoustache;":"⎱","rnmid;":"⫮","roang;":"⟭","roarr;":"⇾","robrk;":"⟧","ropar;":"⦆","ropf;":"𝕣","roplus;":"⨮","rotimes;":"⨵","rpar;":")","rpargt;":"⦔","rppolint;":"⨒","rrarr;":"⇉","rsaquo;":"›","rscr;":"𝓇","rsh;":"↱","rsqb;":"]","rsquo;":"’","rsquor;":"’","rthree;":"⋌","rtimes;":"⋊","rtri;":"▹","rtrie;":"⊵","rtrif;":"▸","rtriltri;":"⧎","ruluhar;":"⥨","rx;":"℞","sacute;":"ś","sbquo;":"‚","sc;":"≻","scE;":"⪴","scap;":"⪸","scaron;":"š","sccue;":"≽","sce;":"⪰","scedil;":"ş","scirc;":"ŝ","scnE;":"⪶","scnap;":"⪺","scnsim;":"⋩","scpolint;":"⨓","scsim;":"≿","scy;":"с","sdot;":"⋅","sdotb;":"⊡","sdote;":"⩦","seArr;":"⇘","searhk;":"⤥","searr;":"↘","searrow;":"↘","sect":"§","sect;":"§","semi;":";","seswar;":"⤩","setminus;":"∖","setmn;":"∖","sext;":"✶","sfr;":"𝔰","sfrown;":"⌢","sharp;":"♯","shchcy;":"щ","shcy;":"ш","shortmid;":"∣","shortparallel;":"∥","shy":"­","shy;":"­","sigma;":"σ","sigmaf;":"ς","sigmav;":"ς","sim;":"∼","simdot;":"⩪","sime;":"≃","simeq;":"≃","simg;":"⪞","simgE;":"⪠","siml;":"⪝","simlE;":"⪟","simne;":"≆","simplus;":"⨤","simrarr;":"⥲","slarr;":"←","smallsetminus;":"∖","smashp;":"⨳","smeparsl;":"⧤","smid;":"∣","smile;":"⌣","smt;":"⪪","smte;":"⪬","smtes;":"⪬︀","softcy;":"ь","sol;":"/","solb;":"⧄","solbar;":"⌿","sopf;":"𝕤","spades;":"♠","spadesuit;":"♠","spar;":"∥","sqcap;":"⊓","sqcaps;":"⊓︀","sqcup;":"⊔","sqcups;":"⊔︀","sqsub;":"⊏","sqsube;":"⊑","sqsubset;":"⊏","sqsubseteq;":"⊑","sqsup;":"⊐","sqsupe;":"⊒","sqsupset;":"⊐","sqsupseteq;":"⊒","squ;":"□","square;":"□","squarf;":"▪","squf;":"▪","srarr;":"→","sscr;":"𝓈","ssetmn;":"∖","ssmile;":"⌣","sstarf;":"⋆","star;":"☆","starf;":"★","straightepsilon;":"ϵ","straightphi;":"ϕ","strns;":"¯","sub;":"⊂","subE;":"⫅","subdot;":"⪽","sube;":"⊆","subedot;":"⫃","submult;":"⫁","subnE;":"⫋","subne;":"⊊","subplus;":"⪿","subrarr;":"⥹","subset;":"⊂","subseteq;":"⊆","subseteqq;":"⫅","subsetneq;":"⊊","subsetneqq;":"⫋","subsim;":"⫇","subsub;":"⫕","subsup;":"⫓","succ;":"≻","succapprox;":"⪸","succcurlyeq;":"≽","succeq;":"⪰","succnapprox;":"⪺","succneqq;":"⪶","succnsim;":"⋩","succsim;":"≿","sum;":"∑","sung;":"♪","sup1":"¹","sup1;":"¹","sup2":"²","sup2;":"²","sup3":"³","sup3;":"³","sup;":"⊃","supE;":"⫆","supdot;":"⪾","supdsub;":"⫘","supe;":"⊇","supedot;":"⫄","suphsol;":"⟉","suphsub;":"⫗","suplarr;":"⥻","supmult;":"⫂","supnE;":"⫌","supne;":"⊋","supplus;":"⫀","supset;":"⊃","supseteq;":"⊇","supseteqq;":"⫆","supsetneq;":"⊋","supsetneqq;":"⫌","supsim;":"⫈","supsub;":"⫔","supsup;":"⫖","swArr;":"⇙","swarhk;":"⤦","swarr;":"↙","swarrow;":"↙","swnwar;":"⤪","szlig":"ß","szlig;":"ß","target;":"⌖","tau;":"τ","tbrk;":"⎴","tcaron;":"ť","tcedil;":"ţ","tcy;":"т","tdot;":"⃛","telrec;":"⌕","tfr;":"𝔱","there4;":"∴","therefore;":"∴","theta;":"θ","thetasym;":"ϑ","thetav;":"ϑ","thickapprox;":"≈","thicksim;":"∼","thinsp;":" ","thkap;":"≈","thksim;":"∼","thorn":"þ","thorn;":"þ","tilde;":"˜","times":"×","times;":"×","timesb;":"⊠","timesbar;":"⨱","timesd;":"⨰","tint;":"∭","toea;":"⤨","top;":"⊤","topbot;":"⌶","topcir;":"⫱","topf;":"𝕥","topfork;":"⫚","tosa;":"⤩","tprime;":"‴","trade;":"™","triangle;":"▵","triangledown;":"▿","triangleleft;":"◃","trianglelefteq;":"⊴","triangleq;":"≜","triangleright;":"▹","trianglerighteq;":"⊵","tridot;":"◬","trie;":"≜","triminus;":"⨺","triplus;":"⨹","trisb;":"⧍","tritime;":"⨻","trpezium;":"⏢","tscr;":"𝓉","tscy;":"ц","tshcy;":"ћ","tstrok;":"ŧ","twixt;":"≬","twoheadleftarrow;":"↞","twoheadrightarrow;":"↠","uArr;":"⇑","uHar;":"⥣","uacute":"ú","uacute;":"ú","uarr;":"↑","ubrcy;":"ў","ubreve;":"ŭ","ucirc":"û","ucirc;":"û","ucy;":"у","udarr;":"⇅","udblac;":"ű","udhar;":"⥮","ufisht;":"⥾","ufr;":"𝔲","ugrave":"ù","ugrave;":"ù","uharl;":"↿","uharr;":"↾","uhblk;":"▀","ulcorn;":"⌜","ulcorner;":"⌜","ulcrop;":"⌏","ultri;":"◸","umacr;":"ū","uml":"¨","uml;":"¨","uogon;":"ų","uopf;":"𝕦","uparrow;":"↑","updownarrow;":"↕","upharpoonleft;":"↿","upharpoonright;":"↾","uplus;":"⊎","upsi;":"υ","upsih;":"ϒ","upsilon;":"υ","upuparrows;":"⇈","urcorn;":"⌝","urcorner;":"⌝","urcrop;":"⌎","uring;":"ů","urtri;":"◹","uscr;":"𝓊","utdot;":"⋰","utilde;":"ũ","utri;":"▵","utrif;":"▴","uuarr;":"⇈","uuml":"ü","uuml;":"ü","uwangle;":"⦧","vArr;":"⇕","vBar;":"⫨","vBarv;":"⫩","vDash;":"⊨","vangrt;":"⦜","varepsilon;":"ϵ","varkappa;":"ϰ","varnothing;":"∅","varphi;":"ϕ","varpi;":"ϖ","varpropto;":"∝","varr;":"↕","varrho;":"ϱ","varsigma;":"ς","varsubsetneq;":"⊊︀","varsubsetneqq;":"⫋︀","varsupsetneq;":"⊋︀","varsupsetneqq;":"⫌︀","vartheta;":"ϑ","vartriangleleft;":"⊲","vartriangleright;":"⊳","vcy;":"в","vdash;":"⊢","vee;":"∨","veebar;":"⊻","veeeq;":"≚","vellip;":"⋮","verbar;":"|","vert;":"|","vfr;":"𝔳","vltri;":"⊲","vnsub;":"⊂⃒","vnsup;":"⊃⃒","vopf;":"𝕧","vprop;":"∝","vrtri;":"⊳","vscr;":"𝓋","vsubnE;":"⫋︀","vsubne;":"⊊︀","vsupnE;":"⫌︀","vsupne;":"⊋︀","vzigzag;":"⦚","wcirc;":"ŵ","wedbar;":"⩟","wedge;":"∧","wedgeq;":"≙","weierp;":"℘","wfr;":"𝔴","wopf;":"𝕨","wp;":"℘","wr;":"≀","wreath;":"≀","wscr;":"𝓌","xcap;":"⋂","xcirc;":"◯","xcup;":"⋃","xdtri;":"▽","xfr;":"𝔵","xhArr;":"⟺","xharr;":"⟷","xi;":"ξ","xlArr;":"⟸","xlarr;":"⟵","xmap;":"⟼","xnis;":"⋻","xodot;":"⨀","xopf;":"𝕩","xoplus;":"⨁","xotime;":"⨂","xrArr;":"⟹","xrarr;":"⟶","xscr;":"𝓍","xsqcup;":"⨆","xuplus;":"⨄","xutri;":"△","xvee;":"⋁","xwedge;":"⋀","yacute":"ý","yacute;":"ý","yacy;":"я","ycirc;":"ŷ","ycy;":"ы","yen":"¥","yen;":"¥","yfr;":"𝔶","yicy;":"ї","yopf;":"𝕪","yscr;":"𝓎","yucy;":"ю","yuml":"ÿ","yuml;":"ÿ","zacute;":"ź","zcaron;":"ž","zcy;":"з","zdot;":"ż","zeetrf;":"ℨ","zeta;":"ζ","zfr;":"𝔷","zhcy;":"ж","zigrarr;":"⇝","zopf;":"𝕫","zscr;":"𝓏","zwj;":"‍","zwnj;":"‌"}

const MAX_ENTITY_NAME_LENGTH = (() => {
  let length = 0
  for (const name of Object.keys(NAMED_ENTITIES)) {
    const withoutSemicolon = name.endsWith(';') ? name.length - 1 : name.length
    if (withoutSemicolon > length) length = withoutSemicolon
  }
  return length
})()

const WINDOWS_1252_REPLACEMENTS = {
  0x80: 0x20ac,
  0x82: 0x201a,
  0x83: 0x0192,
  0x84: 0x201e,
  0x85: 0x2026,
  0x86: 0x2020,
  0x87: 0x2021,
  0x88: 0x02c6,
  0x89: 0x2030,
  0x8a: 0x0160,
  0x8b: 0x2039,
  0x8c: 0x0152,
  0x8e: 0x017d,
  0x91: 0x2018,
  0x92: 0x2019,
  0x93: 0x201c,
  0x94: 0x201d,
  0x95: 0x2022,
  0x96: 0x2013,
  0x97: 0x2014,
  0x98: 0x02dc,
  0x99: 0x2122,
  0x9a: 0x0161,
  0x9b: 0x203a,
  0x9c: 0x0153,
  0x9e: 0x017e,
  0x9f: 0x0178,
}

function decodeNumericReference(codePoint) {
  if (codePoint === 0 || codePoint > 0x10ffff || (codePoint >= 0xd800 && codePoint <= 0xdfff)) {
    return '\ufffd'
  }
  return String.fromCodePoint(WINDOWS_1252_REPLACEMENTS[codePoint] || codePoint)
}

function isAsciiAlphaCode(code) {
  return (code >= 65 && code <= 90) || (code >= 97 && code <= 122)
}

function isAsciiDigitCode(code) {
  return code >= 48 && code <= 57
}

function isHexDigitCode(code) {
  return (
    isAsciiDigitCode(code) ||
    (code >= 65 && code <= 70) ||
    (code >= 97 && code <= 102)
  )
}

function isAsciiAlphanumericCode(code) {
  return isAsciiAlphaCode(code) || isAsciiDigitCode(code)
}

function hasOwn(object, key) {
  return Object.prototype.hasOwnProperty.call(object, key)
}

// Lowercase ASCII A-Z without using String#toLowerCase on a whole document.
// Unicode lowercasing can change UTF-16 length (for example "İ" -> "i\u0307"),
// which would invalidate source offsets and break tag recognition.
function asciiLower(value) {
  return value.replace(/[A-Z]/g, (char) => String.fromCharCode(char.charCodeAt(0) + 32))
}

function decodeHtmlEntities(value, inAttribute = false) {
  if (value.indexOf('&') === -1) return value

  let result = ''
  let last = 0
  let index = 0

  while ((index = value.indexOf('&', index)) !== -1) {
    result += value.slice(last, index)
    let consumed = 0
    let replacement = ''

    if (value.charCodeAt(index + 1) === 35) {
      // Numeric character reference: &#123; / &#x1F; / &#X1f;
      let cursor = index + 2
      let radix = 10
      if (value[cursor] === 'x' || value[cursor] === 'X') {
        radix = 16
        cursor += 1
      }
      const digitsStart = cursor
      while (
        cursor < value.length &&
        (radix === 16 ? isHexDigitCode(value.charCodeAt(cursor)) : isAsciiDigitCode(value.charCodeAt(cursor)))
      ) {
        cursor += 1
      }
      if (cursor > digitsStart) {
        const codePoint = Number.parseInt(value.slice(digitsStart, cursor), radix)
        if (value[cursor] === ';') cursor += 1
        replacement = decodeNumericReference(codePoint)
        consumed = cursor - index
      }
    } else {
      // Named character reference. HTML picks the longest matching name. The
      // historical "next char is alphanumeric or '='" restriction applies
      // only while decoding an attribute value, not ordinary text/RCDATA.
      const nameStart = index + 1
      const limit = Math.min(value.length, nameStart + MAX_ENTITY_NAME_LENGTH + 1)
      let end = nameStart
      while (end < limit && isAsciiAlphanumericCode(value.charCodeAt(end))) end += 1
      if (value[end] === ';' && end < limit) end += 1

      for (let candidateEnd = end; candidateEnd > nameStart; candidateEnd -= 1) {
        const name = value.slice(nameStart, candidateEnd)
        if (!hasOwn(NAMED_ENTITIES, name)) continue

        const hasSemicolon = name.endsWith(';')
        const nextCode = value.charCodeAt(candidateEnd)
        const ambiguous =
          inAttribute &&
          !hasSemicolon &&
          candidateEnd < value.length &&
          (isAsciiAlphanumericCode(nextCode) || nextCode === 61)

        if (!ambiguous) {
          replacement = NAMED_ENTITIES[name]
          consumed = candidateEnd - index
        }
        break
      }
    }

    if (consumed > 0) {
      result += replacement
      last = index + consumed
      index = last
    } else {
      result += '&'
      last = index + 1
      index = last
    }
  }

  return result + value.slice(last)
}

// Match a complete HTML character reference at `start` in untouched Markdown.
// TDesign's Markdown renderer displays these tokens literally (for example
// "&nbsp;"), so mixed-mode output drops them from plain text instead of
// copying them into the generated Markdown. Code spans are skipped by the
// scanner before this helper is called.
function matchHtmlEntityReference(source, start) {
  if (source[start] !== '&') return -1
  if (source[start + 1] === '#') {
    let cursor = start + 2
    let radix = 10
    if (source[cursor] === 'x' || source[cursor] === 'X') {
      radix = 16
      cursor += 1
    }
    const digitsStart = cursor
    while (
      cursor < source.length &&
      (radix === 16
        ? isHexDigitCode(source.charCodeAt(cursor))
        : isAsciiDigitCode(source.charCodeAt(cursor)))
    ) {
      cursor += 1
    }
    return cursor > digitsStart && source[cursor] === ';' ? cursor + 1 : -1
  }

  let cursor = start + 1
  const limit = Math.min(source.length, cursor + MAX_ENTITY_NAME_LENGTH + 1)
  while (cursor < limit && isAsciiAlphanumericCode(source.charCodeAt(cursor))) cursor += 1
  if (source[cursor] !== ';') return -1
  return hasOwn(NAMED_ENTITIES, source.slice(start + 1, cursor + 1)) ? cursor + 1 : -1
}

// ---------------------------------------------------------------------------
// Small DOM-compatible node model used by the original conversion algorithm
// ---------------------------------------------------------------------------

const ELEMENT_NODE = 1
const TEXT_NODE = 3

function getTextContentIterative(root) {
  let text = ''
  const pending = []
  for (let index = root.childNodes.length - 1; index >= 0; index -= 1) {
    pending.push(root.childNodes[index])
  }
  while (pending.length) {
    const node = pending.pop()
    if (node.nodeType === TEXT_NODE) {
      text += node.data
    } else {
      for (let index = node.childNodes.length - 1; index >= 0; index -= 1) {
        pending.push(node.childNodes[index])
      }
    }
  }
  return text
}

class ElementNode {
  constructor(tagName, attributes) {
    this.nodeType = ELEMENT_NODE
    this.tagName = tagName
    this.attributes = attributes || Object.create(null)
    this.childNodes = []
    this.parentNode = null
    this._dropLeadingNewline = false
  }

  get children() {
    return this.childNodes.filter((child) => child.nodeType === ELEMENT_NODE)
  }

  get textContent() {
    return getTextContentIterative(this)
  }

  getAttribute(name) {
    return hasOwn(this.attributes, name) ? this.attributes[name] : null
  }

  querySelector(selector) {
    const wanted = asciiLower(selector)
    const pending = []
    for (let index = this.childNodes.length - 1; index >= 0; index -= 1) {
      pending.push(this.childNodes[index])
    }
    while (pending.length) {
      const child = pending.pop()
      if (child.nodeType !== ELEMENT_NODE) continue
      if (child.tagName === wanted) return child
      for (let index = child.childNodes.length - 1; index >= 0; index -= 1) {
        pending.push(child.childNodes[index])
      }
    }
    return null
  }

  querySelectorAll(selector) {
    const wanted = asciiLower(selector)
    const result = []
    const pending = []
    for (let index = this.childNodes.length - 1; index >= 0; index -= 1) {
      pending.push(this.childNodes[index])
    }
    while (pending.length) {
      const child = pending.pop()
      if (child.nodeType !== ELEMENT_NODE) continue
      if (child.tagName === wanted) result.push(child)
      for (let index = child.childNodes.length - 1; index >= 0; index -= 1) {
        pending.push(child.childNodes[index])
      }
    }
    return result
  }
}

function createTextNode(data) {
  return {
    nodeType: TEXT_NODE,
    data,
    textContent: data,
    childNodes: [],
    parentNode: null,
  }
}

// ---------------------------------------------------------------------------
// HTML tokenizer + tree builder
// ---------------------------------------------------------------------------

const VOID_TAGS = new Set([
  'area',
  'base',
  'basefont',
  'bgsound',
  'br',
  'col',
  'embed',
  'frame',
  'hr',
  'img',
  'input',
  'keygen',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr',
])

const RAWTEXT_TAGS = new Set([
  'script',
  'style',
  'xmp',
  'iframe',
  'noembed',
  'noframes',
  'noscript',
])

const RCDATA_TAGS = new Set(['title', 'textarea'])

const HEAD_ONLY_TAGS = new Set([
  'base',
  'basefont',
  'bgsound',
  'link',
  'meta',
  'noframes',
  'noscript',
  'script',
  'style',
  'template',
  'title',
])

// Tags which may legally occur while the "in head" insertion mode is active.
// Any other start tag implicitly closes an unclosed <head>.
const HEAD_ALLOWED_START_TAGS = new Set([
  'base',
  'basefont',
  'bgsound',
  'link',
  'meta',
  'noframes',
  'noscript',
  'script',
  'style',
  'template',
  'title',
])

function isAsciiWhitespaceCode(code) {
  return code === 9 || code === 10 || code === 12 || code === 13 || code === 32
}

function findRawTextEnd(source, lowerSource, start, tagName) {
  let searchFrom = start
  const needle = '</' + tagName

  while (searchFrom < source.length) {
    const found = lowerSource.indexOf(needle, searchFrom)
    if (found === -1) return -1
    const after = lowerSource.charCodeAt(found + needle.length)
    if (
      Number.isNaN(after) ||
      after === 62 ||
      after === 47 ||
      isAsciiWhitespaceCode(after)
    ) {
      return found
    }
    searchFrom = found + needle.length
  }
  return -1
}

function parseHtml(source) {
  const root = new ElementNode('#document', Object.create(null))
  const stack = [root]
  const lowerSource = asciiLower(source)

  const current = () => stack[stack.length - 1]

  const appendText = (data) => {
    if (!data) return
    // In HTML, non-whitespace character data or a body start tag implicitly
    // closes an open <head> element. Without this, a valid document such as
    // "<head><title>T</title><body>..." would put the whole body in <head>.
    if (current().tagName === 'head' && !/^[\t\n\f\r ]*$/.test(data)) {
      stack.length -= 1
    }
    const parent = current()
    if (parent._dropLeadingNewline) {
      parent._dropLeadingNewline = false
      if (data[0] === '\n') data = data.slice(1)
      if (!data) return
    }
    const previous = parent.childNodes[parent.childNodes.length - 1]
    if (previous && previous.nodeType === TEXT_NODE) {
      previous.data += data
      previous.textContent = previous.data
    } else {
      const node = createTextNode(data)
      node.parentNode = parent
      parent.childNodes.push(node)
    }
  }

  const appendElement = (element) => {
    const parent = current()
    parent._dropLeadingNewline = false
    element.parentNode = parent
    parent.childNodes.push(element)
  }

  const parseStartTag = (start) => {
    // `start` points just past "<".
    let cursor = start
    while (
      cursor < source.length &&
      !isAsciiWhitespaceCode(source.charCodeAt(cursor)) &&
      source[cursor] !== '/' &&
      source[cursor] !== '>'
    ) {
      cursor += 1
    }
    const name = lowerSource.slice(start, cursor)
    const attributes = Object.create(null)
    let selfClosing = false

    while (cursor < source.length) {
      while (cursor < source.length && isAsciiWhitespaceCode(source.charCodeAt(cursor))) {
        cursor += 1
      }
      if (cursor >= source.length) break
      if (source[cursor] === '>') {
        cursor += 1
        break
      }
      if (source[cursor] === '/') {
        if (source[cursor + 1] === '>') {
          selfClosing = true
          cursor += 2
          break
        }
        cursor += 1
        continue
      }

      const attrStart = cursor
      while (
        cursor < source.length &&
        !isAsciiWhitespaceCode(source.charCodeAt(cursor)) &&
        source[cursor] !== '/' &&
        source[cursor] !== '>' &&
        source[cursor] !== '='
      ) {
        cursor += 1
      }
      if (cursor === attrStart) {
        // A stray '=' or similar character: consume it to guarantee progress.
        cursor += 1
        continue
      }
      const attrName = lowerSource.slice(attrStart, cursor)
      while (cursor < source.length && isAsciiWhitespaceCode(source.charCodeAt(cursor))) {
        cursor += 1
      }

      let attrValue = ''
      if (source[cursor] === '=') {
        cursor += 1
        while (cursor < source.length && isAsciiWhitespaceCode(source.charCodeAt(cursor))) {
          cursor += 1
        }
        const quote = source[cursor]
        if (quote === '"' || quote === "'") {
          cursor += 1
          const valueStart = cursor
          while (cursor < source.length && source[cursor] !== quote) cursor += 1
          attrValue = source.slice(valueStart, cursor)
          if (source[cursor] === quote) cursor += 1
        } else {
          const valueStart = cursor
          while (
            cursor < source.length &&
            !isAsciiWhitespaceCode(source.charCodeAt(cursor)) &&
            source[cursor] !== '>'
          ) {
            cursor += 1
          }
          attrValue = source.slice(valueStart, cursor)
        }
      }

      // HTML keeps the first occurrence when an attribute is duplicated.
      if (!hasOwn(attributes, attrName)) {
        attributes[attrName] = decodeHtmlEntities(attrValue, true)
      }
    }

    return { name, attributes, selfClosing, cursor }
  }

  // Insertion helpers -------------------------------------------------------

  const DEFAULT_SCOPE_STOPS = new Set([
    'applet',
    'caption',
    'html',
    'marquee',
    'object',
    'table',
    'td',
    'template',
    'th',
  ])
  const BUTTON_SCOPE_STOPS = new Set([...DEFAULT_SCOPE_STOPS, 'button'])
  const LIST_ITEM_STOPS = new Set([...DEFAULT_SCOPE_STOPS, 'ol', 'ul'])
  const TABLE_STOPS = new Set(['html', 'table', 'template'])

  const findOpenIndex = (names, stops) => {
    for (let index = stack.length - 1; index > 0; index -= 1) {
      const tag = stack[index].tagName
      if (names.has(tag)) return index
      if (stops && stops.has(tag)) return -1
    }
    return -1
  }

  const popTo = (index) => {
    if (index > 0) stack.length = index
  }

  const closeParagraph = () => {
    popTo(findOpenIndex(new Set(['p']), BUTTON_SCOPE_STOPS))
  }

  const closePreviousA = () => {
    const index = findOpenIndex(new Set(['a']), DEFAULT_SCOPE_STOPS)
    if (index > 0) popTo(index)
  }

  const closePreviousListItem = () => {
    popTo(findOpenIndex(new Set(['li']), LIST_ITEM_STOPS))
  }

  const closePreviousDefinitionItem = () => {
    popTo(findOpenIndex(new Set(['dt', 'dd']), DEFAULT_SCOPE_STOPS))
  }

  const closeCurrentCell = () => {
    popTo(findOpenIndex(new Set(['td', 'th']), TABLE_STOPS))
  }

  const closeCurrentRow = () => {
    popTo(findOpenIndex(new Set(['tr']), TABLE_STOPS))
  }

  const closeCurrentSection = () => {
    popTo(findOpenIndex(new Set(['thead', 'tbody', 'tfoot']), TABLE_STOPS))
  }

  const P_CLOSING_START_TAGS = new Set([
    'address',
    'article',
    'aside',
    'blockquote',
    'center',
    'details',
    'dialog',
    'dir',
    'div',
    'dl',
    'dt',
    'dd',
    'fieldset',
    'figcaption',
    'figure',
    'footer',
    'form',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'header',
    'hgroup',
    'hr',
    'li',
    'listing',
    'main',
    'menu',
    'nav',
    'ol',
    'p',
    'plaintext',
    'pre',
    'search',
    'section',
    'summary',
    'table',
    'ul',
    'xmp',
  ])

  const TABLE_SECTION_TAGS = new Set(['tbody', 'tfoot', 'thead'])
  const TABLE_CELL_TAGS = new Set(['td', 'th'])
  const HEADING_TAGS = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'])

  const inForeignContext = () => {
    for (let index = stack.length - 1; index > 0; index -= 1) {
      const tag = stack[index].tagName
      if (tag === 'svg' || tag === 'math') return true
    }
    return false
  }

  const handleStartTag = (token) => {
    let name = token.name
    if (name === 'image') name = 'img'

    if (current().tagName === 'head' && !HEAD_ALLOWED_START_TAGS.has(token.name)) {
      stack.length -= 1
    }

    // Nested <form> start tags are ignored by HTML parsers. Reproducing that
    // matters here because the converter drops the form subtree: without this
    // rule, a stray inner <form> would make following content look nested.
    if (
      name === 'form' &&
      findOpenIndex(new Set(['form']), DEFAULT_SCOPE_STOPS) > 0
    ) {
      return
    }

    if (P_CLOSING_START_TAGS.has(name)) closeParagraph()

    if (name === 'a') closePreviousA()
    if (name === 'li') closePreviousListItem()
    if (name === 'dt' || name === 'dd') closePreviousDefinitionItem()

    if (HEADING_TAGS.has(name) && HEADING_TAGS.has(current().tagName)) {
      popTo(stack.length - 1)
    }

    if (name === 'option' && current().tagName === 'option') {
      popTo(stack.length - 1)
    }
    if (name === 'optgroup') {
      if (current().tagName === 'option') popTo(stack.length - 1)
      if (current().tagName === 'optgroup') popTo(stack.length - 1)
    }

    if (name === 'td' || name === 'th') {
      closeCurrentCell()
      // The browser creates an implicit <tr> when a cell is written directly
      // under <table>, <tbody>, <thead> or <tfoot>.
      if (findOpenIndex(new Set(['tr']), TABLE_STOPS) === -1) {
        const tableIndex = findOpenIndex(new Set(['table']), null)
        if (tableIndex > 0) {
          const row = new ElementNode('tr', Object.create(null))
          appendElement(row)
          stack.push(row)
        }
      }
    } else if (name === 'tr') {
      closeCurrentCell()
      closeCurrentRow()
    } else if (TABLE_SECTION_TAGS.has(name)) {
      closeCurrentCell()
      closeCurrentRow()
      closeCurrentSection()
    } else if (name === 'caption' || name === 'colgroup') {
      closeCurrentCell()
      closeCurrentRow()
      closeCurrentSection()
    }

    const element = new ElementNode(name, token.attributes)
    appendElement(element)

    if (VOID_TAGS.has(name)) return
    if (token.selfClosing && (name === 'svg' || name === 'math' || inForeignContext())) {
      return
    }

    stack.push(element)
    if (name === 'pre' || name === 'textarea' || name === 'listing') {
      element._dropLeadingNewline = true
    }
  }

  const handleEndTag = (name) => {
    if (name === 'br') {
      const br = new ElementNode('br', Object.create(null))
      appendElement(br)
      return
    }

    // Close the nearest matching open element; any optional-end-tag elements
    // above it are implicitly closed at the same time.
    for (let index = stack.length - 1; index > 0; index -= 1) {
      if (stack[index].tagName === name) {
        stack.length = index
        return
      }
    }
  }

  let cursor = 0
  while (cursor < source.length) {
    const nextTag = source.indexOf('<', cursor)
    if (nextTag === -1) {
      appendText(decodeHtmlEntities(source.slice(cursor)))
      break
    }
    if (nextTag > cursor) {
      appendText(decodeHtmlEntities(source.slice(cursor, nextTag)))
      cursor = nextTag
    }

    if (source.startsWith('<!--', cursor)) {
      const commentEnd = source.indexOf('-->', cursor + 4)
      if (commentEnd === -1) {
        cursor = source.length
      } else {
        cursor = commentEnd + 3
      }
      continue
    }

    if (source.startsWith('<![CDATA[', cursor)) {
      const cdataEnd = source.indexOf('>', cursor + 9)
      cursor = cdataEnd === -1 ? source.length : cdataEnd + 1
      continue
    }

    if (source.startsWith('<!', cursor) || source.startsWith('<?', cursor)) {
      // DOCTYPE, bogus comment or processing instruction: all are ignored by
      // the converter. Skip to the closing '>', respecting simple quotes so
      // that a public/system identifier containing '>' does not end early.
      let quote = ''
      let scan = cursor + 2
      while (scan < source.length) {
        const char = source[scan]
        if (quote) {
          if (char === quote) quote = ''
        } else if (char === '"' || char === "'") {
          quote = char
        } else if (char === '>') {
          scan += 1
          break
        }
        scan += 1
      }
      cursor = scan
      continue
    }

    if (source[cursor + 1] === '/') {
      let scan = cursor + 2
      if (!isAsciiAlphaCode(source.charCodeAt(scan))) {
        const close = source.indexOf('>', scan)
        cursor = close === -1 ? source.length : close + 1
        continue
      }
      const nameStart = scan
      while (
        scan < source.length &&
        !isAsciiWhitespaceCode(source.charCodeAt(scan)) &&
        source[scan] !== '>' &&
        source[scan] !== '/'
      ) {
        scan += 1
      }
      const name = lowerSource.slice(nameStart, scan)
      const tagEnd = source.indexOf('>', scan)
      cursor = tagEnd === -1 ? source.length : tagEnd + 1
      handleEndTag(name)
      continue
    }

    if (isAsciiAlphaCode(source.charCodeAt(cursor + 1))) {
      const parsed = parseStartTag(cursor + 1)
      cursor = parsed.cursor
      const name = parsed.name
      handleStartTag({ ...parsed, name })

      if (name === 'plaintext') {
        appendText(source.slice(cursor))
        cursor = source.length
        continue
      }

      if (name === 'image') {
        // The HTML parser normalizes <image> to <img>; handleStartTag did the
        // same, but the raw-text check below must use the normalized name too.
      }

      if (
        !VOID_TAGS.has(name) &&
        (RAWTEXT_TAGS.has(name) || RCDATA_TAGS.has(name))
      ) {
        // For raw-text/RCDATA elements the slash in <script/> is not a real
        // self-closing marker in HTML. Content still runs to the matching end
        // tag; the element remains on the stack until that end tag arrives.
        const rawEnd = findRawTextEnd(source, lowerSource, cursor, name)
        const rawEndIndex = rawEnd === -1 ? source.length : rawEnd
        const rawText = source.slice(cursor, rawEndIndex)
        if (rawText) {
          appendText(RCDATA_TAGS.has(name) ? decodeHtmlEntities(rawText) : rawText)
        }
        cursor = rawEndIndex
      }
      continue
    }

    // A literal '<' that does not begin a tag is text.
    appendText('<')
    cursor += 1
  }

  return root
}

function collectBodyNodes(root) {
  const result = []

  const visitDocumentLevel = (node) => {
    for (const child of node.childNodes) {
      if (child.nodeType === ELEMENT_NODE) {
        if (child.tagName === 'html') {
          visitDocumentLevel(child)
          continue
        }
        if (child.tagName === 'head') continue
        if (child.tagName === 'body') {
          for (const bodyChild of child.childNodes) result.push(bodyChild)
          continue
        }
        if (HEAD_ONLY_TAGS.has(child.tagName)) continue
      }
      // Comments and doctypes are not stored by the tree builder. Top-level
      // whitespace is harmless: the converter trims the final result.
      result.push(child)
    }
  }

  visitDocumentLevel(root)
  return result
}

// ---------------------------------------------------------------------------
// Original recursive HTML -> Markdown conversion rules
// ---------------------------------------------------------------------------

const BLOCK_TAGS = new Set([
  'address',
  'article',
  'aside',
  'blockquote',
  'body',
  'caption',
  'center',
  'dd',
  'details',
  'dialog',
  'dir',
  'div',
  'dl',
  'dt',
  'fieldset',
  'figcaption',
  'figure',
  'footer',
  'form',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'header',
  'hgroup',
  'hr',
  'html',
  'legend',
  'li',
  'listing',
  'main',
  'menu',
  'nav',
  'ol',
  'p',
  'plaintext',
  'pre',
  'search',
  'section',
  'summary',
  'table',
  'tbody',
  'td',
  'tfoot',
  'th',
  'thead',
  'tr',
  'ul',
  'xmp',
])

const SKIPPED_TAGS = new Set([
  'button',
  'canvas',
  'form',
  'iframe',
  'input',
  'noscript',
  'script',
  'select',
  'style',
  'svg',
  'template',
  'textarea',
])

// HTML whitespace collapsing applies only to source text, never to Markdown
// that has already been generated (where spaces may be part of code spans,
// hard line breaks, indentation, or literal punctuation spacing).
const normalizeText = (value) =>
  value.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ')

// Boundary trimming only. Do not rewrite internal spaces/newlines here:
// generated fenced code and table cells may legitimately contain them.
const trimBlock = (value) => value.replace(/^[\t\n\r ]+|[\t\n\r ]+$/g, '')
const trimInlineSpaces = (value) => {
  let result = value
  while (true) {
    const previous = result
    result = result.replace(/^[ \t]+|[ \t]+$/g, '')
    // A generated hard break at the very start/end of a paragraph or inline
    // wrapper has no following line; drop it instead of leaving a lone "\".
    if (result.startsWith('\\\n')) result = result.slice(2)
    if (result.endsWith('\\\n')) result = result.slice(0, -2)
    if (result === previous) return result
  }
}

// Escape source text that must remain literal when placed in Markdown/GFM.
// Backslashes escape all of these ASCII punctuation characters in CommonMark.
const MARKDOWN_TEXT_META = /[\\`*_[\]<>#+\-|=~]/g
const escapeMarkdownText = (value) =>
  value
    .replace(MARKDOWN_TEXT_META, '\\$&')
    .replace(/&(?=[A-Za-z#])/g, '\\&')
    .replace(/(\d)([.)])/g, '$1\\$2')

const isSafeUrl = (value) => {
  // Browsers ignore ASCII whitespace/control characters around and inside a
  // URL scheme. Normalize the same way before checking the denied protocols,
  // so "java\nscript:" and "java\tscript:" cannot bypass the check.
  const compact = asciiLower(value).replace(/[\u0000-\u0020\u007f]+/g, '')
  if (!compact) return false
  if (compact.startsWith('javascript:')) return false
  if (compact.startsWith('vbscript:')) return false
  if (compact.startsWith('data:')) return false
  return true
}

function formatLinkDestination(value) {
  const raw = value.trim()
  let encoded
  try {
    encoded = encodeURI(raw)
  } catch {
    // Lone surrogates cannot be URI-encoded. Replace them, then encode.
    encoded = encodeURI(raw.replace(/[\ud800-\udfff]/g, '\ufffd'))
  }
  encoded = encoded.replace(/</g, '%3C').replace(/>/g, '%3E')
  // Parentheses can end a bare CommonMark destination early. Angle brackets
  // also make whitespace/control characters unambiguous.
  if (/[()\\\s]/.test(raw)) return '<' + encoded + '>'
  return encoded
}

function codeFence(value, language = '') {
  const normalized = value.replace(/\r\n?/g, '\n').replace(/\n+$/, '')
  let longestBacktickRun = 0
  for (const match of normalized.matchAll(/`+/g)) {
    if (match[0].length > longestBacktickRun) longestBacktickRun = match[0].length
  }
  const fence = '`'.repeat(Math.max(3, longestBacktickRun + 1))
  return fence + language + '\n' + normalized + '\n' + fence
}

function inlineCode(value) {
  // Line endings in a CommonMark code span are normalized to spaces.
  let text = value.replace(/\r\n?|\n/g, ' ')
  if (!text) return ''
  let longestBacktickRun = 0
  for (const match of text.matchAll(/`+/g)) {
    if (match[0].length > longestBacktickRun) longestBacktickRun = match[0].length
  }
  const delimiter = '`'.repeat(longestBacktickRun + 1)
  const allSpaces = /^ *$/.test(text)
  const needsPadding =
    text.startsWith('`') ||
    text.endsWith('`') ||
    (!allSpaces && (text.startsWith(' ') || text.endsWith(' ')))
  return delimiter + (needsPadding ? ' ' : '') + text + (needsPadding ? ' ' : '') + delimiter
}

// MAX depth guards recursion in the serializer. A deeply nested source is
// reduced to its escaped text instead of throwing RangeError.
const MAX_CONVERSION_DEPTH = 200
let conversionDepth = 0

function renderInlineNodes(nodes, context) {
  let result = ''
  for (const node of nodes) {
    let part = convertNode(node, context)
    // HTML collapses whitespace across inline boundaries. Only merge spaces
    // at those boundaries; spaces inside code spans are never touched.
    if (result.endsWith(' ') && part.startsWith(' ')) part = part.slice(1)
    result += part
  }
  return result
}

function wrapInlineContent(content, open, close) {
  if (!content) return ''
  while (content.startsWith('\\\n')) content = content.slice(2)
  while (content.endsWith('\\\n')) content = content.slice(0, -2)
  if (!content) return ''
  const match = content.match(/^([ \t]*)([\s\S]*?)([ \t]*)$/)
  if (!match[2]) return content
  return match[1] + open + match[2] + close + match[3]
}

function collectFlowBlocks(nodes, context) {
  const blocks = []
  let inlineNodes = []

  const flushInline = () => {
    if (inlineNodes.length === 0) return
    const text = trimInlineSpaces(renderInlineNodes(inlineNodes, context))
    if (text) blocks.push({ kind: 'paragraph', text })
    inlineNodes = []
  }

  for (const child of nodes) {
    if (child.nodeType === ELEMENT_NODE && BLOCK_TAGS.has(child.tagName)) {
      flushInline()
      const text = trimBlock(convertNode(child, context))
      if (text) {
        const kind = child.tagName === 'ul' || child.tagName === 'ol' ? 'list' : 'block'
        blocks.push({ kind, text })
      }
    } else {
      inlineNodes.push(child)
    }
  }
  flushInline()
  return blocks
}

function renderFlowBlocks(nodes, context) {
  return collectFlowBlocks(nodes, context)
    .map((block) => trimBlock(block.text))
    .filter(Boolean)
    .join('\n\n')
}

function indentListItemBlock(text, indentation) {
  return text
    .split('\n')
    .map((line) => (line ? indentation + line : ''))
    .join('\n')
}

function renderList(element, ordered, context) {
  if ((context.listDepth || 0) > MAX_CONVERSION_DEPTH) {
    return escapeMarkdownText(normalizeText(getTextContentIterative(element)))
  }

  let nextNumber = 1
  if (ordered) {
    const start = Number.parseInt(element.getAttribute('start') || '1', 10)
    if (Number.isFinite(start)) nextNumber = start
  }

  const itemContext = { ...context, listDepth: (context.listDepth || 0) + 1 }
  const parts = []
  let itemIndex = 0
  let strayChildren = []

  const flushStray = () => {
    if (strayChildren.length === 0) return
    const blocks = collectFlowBlocks(strayChildren, itemContext)
      .map((block) => trimBlock(block.text))
      .filter(Boolean)
    for (const text of blocks) parts.push({ kind: 'stray', text })
    strayChildren = []
  }

  for (const child of element.childNodes) {
    if (child.nodeType !== ELEMENT_NODE || child.tagName !== 'li') {
      // HTML parsers retain non-li children (text or malformed wrapper
      // elements) under ul/ol. Do not silently discard that content.
      strayChildren.push(child)
      continue
    }

    flushStray()
    let number = nextNumber
    if (ordered) {
      const value = Number.parseInt(child.getAttribute('value') || '', 10)
      if (Number.isFinite(value)) number = value
      nextNumber = number + 1
    }
    parts.push({
      kind: 'item',
      text: renderListItem(child, ordered, number, itemIndex, itemContext),
    })
    itemIndex += 1
  }
  flushStray()

  let result = ''
  for (let index = 0; index < parts.length; index += 1) {
    if (index > 0) {
      result += parts[index - 1].kind === 'item' && parts[index].kind === 'item' ? '\n' : '\n\n'
    }
    result += parts[index].text
  }
  return result
}

function renderListItem(element, ordered, number, index, context) {
  const marker = ordered ? `${number}. ` : '- '
  const indentation = ' '.repeat(marker.length)
  const blocks = collectFlowBlocks(element.childNodes, context)

  if (blocks.length === 0) return marker.trimEnd()
  if (blocks[0].kind === 'list') {
    const lines = [marker.trimEnd()]
    for (const block of blocks) {
      lines.push(indentListItemBlock(block.text, indentation))
    }
    return lines.join('\n')
  }

  const firstLines = blocks[0].text.split('\n')
  let result = marker + firstLines[0]
  if (firstLines.length > 1) {
    result += '\n' + firstLines.slice(1).map((line) => (line ? indentation + line : '')).join('\n')
  }

  for (let blockIndex = 1; blockIndex < blocks.length; blockIndex += 1) {
    const block = blocks[blockIndex]
    const separator = block.kind === 'list' ? '\n' : '\n\n'
    result += separator + indentListItemBlock(block.text, indentation)
  }
  return result
}

function collectOwnTableRows(table) {
  const rows = []
  for (const child of table.children) {
    if (child.tagName === 'tr') {
      rows.push(child)
    } else if (child.tagName === 'thead' || child.tagName === 'tbody' || child.tagName === 'tfoot') {
      for (const row of child.children) {
        if (row.tagName === 'tr') rows.push(row)
      }
    }
  }
  return rows
}

function getTableCellText(cell) {
  let text = ''
  const pending = []
  for (let index = cell.childNodes.length - 1; index >= 0; index -= 1) {
    pending.push(cell.childNodes[index])
  }
  while (pending.length) {
    const node = pending.pop()
    if (node.nodeType === TEXT_NODE) {
      text += node.data
      continue
    }
    if (node.nodeType !== ELEMENT_NODE) continue
    if (node.tagName === 'br') {
      text += ' '
      continue
    }
    if (node.tagName === 'img') {
      const alt = node.getAttribute('alt')
      text += alt === null ? '' : alt
      continue
    }
    if (SKIPPED_TAGS.has(node.tagName)) continue
    for (let index = node.childNodes.length - 1; index >= 0; index -= 1) {
      pending.push(node.childNodes[index])
    }
  }
  return text
}

function escapeTableCell(value) {
  // Escape backslashes before pipes. escapeMarkdownText escapes both, so an
  // existing "\\|" becomes an escaped literal backslash followed by an
  // escaped pipe instead of two backslashes plus a live delimiter.
  return escapeMarkdownText(normalizeText(value))
}

function renderTable(element) {
  const rows = collectOwnTableRows(element)
    .map((row) =>
      Array.from(row.children)
        .filter((cell) => cell.tagName === 'th' || cell.tagName === 'td')
        .map((cell) => escapeTableCell(trimInlineSpaces(getTableCellText(cell)))),
    )
    .filter((cells) => cells.length > 0)

  if (rows.length === 0) return ''

  const headerSource = rows[0]
  const width = headerSource.length
  const normalizeRow = (row) =>
    Array.from({ length: width }, (_, index) => (index < row.length ? row[index] : ''))
  const separator = headerSource.map(() => '---')

  return [
    `| ${headerSource.join(' | ')} |`,
    `| ${separator.join(' | ')} |`,
    ...rows.slice(1).map((row) => `| ${normalizeRow(row).join(' | ')} |`),
  ].join('\n')
}

function convertNode(node, context) {
  conversionDepth += 1
  try {
    if (conversionDepth > MAX_CONVERSION_DEPTH) {
      if (node.nodeType === TEXT_NODE) {
        const raw = node.textContent || ''
        return context.inPre || context.preserveMarkdownText
          ? raw
          : escapeMarkdownText(normalizeText(raw))
      }
      if (node.nodeType !== ELEMENT_NODE || SKIPPED_TAGS.has(node.tagName)) return ''
      const raw = getTextContentIterative(node)
      return context.inPre || context.preserveMarkdownText
        ? raw
        : escapeMarkdownText(normalizeText(raw))
    }
    return convertNodeInner(node, context)
  } finally {
    conversionDepth -= 1
  }
}

function convertNodeInner(node, context) {
  if (node.nodeType === TEXT_NODE) {
    const text = node.textContent || ''
    return context.inPre || context.preserveMarkdownText
      ? text
      : escapeMarkdownText(normalizeText(text))
  }

  if (node.nodeType !== ELEMENT_NODE) {
    return ''
  }

  const element = node
  const tagName = element.tagName

  if (SKIPPED_TAGS.has(tagName)) {
    return ''
  }

  if (tagName === 'br') {
    // Backslash line break survives whitespace trimming and does not depend
    // on two trailing spaces being preserved by later processing.
    return '\\\n'
  }

  if (tagName === 'hr') {
    return '---'
  }

  if (tagName === 'pre') {
    const codeElement = element.querySelector('code')
    const className = (codeElement && codeElement.getAttribute('class')) ?? ''
    const languageMatch = className.match(/language-([\w-]+)/)
    // Use the complete pre text; taking only the first <code> descendant would
    // discard sibling text before/after it.
    return codeFence(element.textContent || '', languageMatch ? languageMatch[1] : '')
  }

  if (tagName === 'code') {
    return inlineCode(element.textContent || '')
  }

  if (tagName === 'a') {
    const content = trimInlineSpaces(renderInlineNodes(element.childNodes, context))
    const href = element.getAttribute('href') || ''
    const fallbackLabel = escapeMarkdownText(normalizeText(href))
    if (!isSafeUrl(href)) return content || fallbackLabel
    return `[${content || fallbackLabel}](${formatLinkDestination(href)})`
  }

  if (tagName === 'img') {
    const src = element.getAttribute('src') || ''
    const altAttribute = element.getAttribute('alt')
    const alt = altAttribute === null ? 'Image' : altAttribute
    const altLabel = escapeMarkdownText(normalizeText(alt))
    if (!isSafeUrl(src)) return altLabel
    return `![${altLabel}](${formatLinkDestination(src)})`
  }

  if (tagName === 'sup' || tagName === 'sub') {
    // Inline HTML tags do not suppress Markdown parsing. Modrinth descriptions
    // use e.g. <sup>_**label:** text_</sup>; dropping the wrapper must keep the
    // inner emphasis markers and punctuation untouched, not HTML-escape them
    // into literal \_ and \*\* in the Markdown result.
    return renderInlineNodes(element.childNodes, { ...context, preserveMarkdownText: true })
  }

  if (tagName === 'strong' || tagName === 'b') {
    return wrapInlineContent(renderInlineNodes(element.childNodes, context), '**', '**')
  }

  if (tagName === 'em' || tagName === 'i') {
    return wrapInlineContent(renderInlineNodes(element.childNodes, context), '*', '*')
  }

  if (tagName === 'del' || tagName === 's') {
    return wrapInlineContent(renderInlineNodes(element.childNodes, context), '~~', '~~')
  }

  if (tagName === 'blockquote') {
    const body = renderFlowBlocks(element.childNodes, context)
    if (!body) return ''
    return body
      .split('\n')
      .map((line) => (line ? `> ${line}` : '>'))
      .join('\n')
  }

  if (/^h[1-6]$/.test(tagName)) {
    const level = Number(tagName[1])
    const content = trimInlineSpaces(renderInlineNodes(element.childNodes, context))
    return content ? `${'#'.repeat(level)} ${content}` : ''
  }

  if (tagName === 'p') {
    return trimInlineSpaces(renderInlineNodes(element.childNodes, context))
  }

  if (tagName === 'ul' || tagName === 'ol') {
    return renderList(element, tagName === 'ol', context)
  }

  if (tagName === 'table') {
    return renderTable(element)
  }

  if (tagName === 'dl') {
    return Array.from(element.children)
      .map((child) => {
        const childTag = child.tagName
        const content = trimBlock(convertNode(child, context))
        if (!content) return ''
        if (childTag === 'dt') {
          return `- **${content.replace(/\n+/g, ' ')}**`
        }
        if (childTag === 'dd') {
          return indentListItemBlock(content, '  ')
        }
        return ''
      })
      .filter(Boolean)
      .join('\n')
  }

  if (tagName === 'span' || tagName === 'small' || tagName === 'mark') {
    return renderInlineNodes(element.childNodes, context)
  }

  if (BLOCK_TAGS.has(tagName)) {
    // Group consecutive inline children into paragraphs; only actual block
    // children create paragraph breaks inside div/section/article/etc.
    return renderFlowBlocks(element.childNodes, context)
  }

  return renderInlineNodes(element.childNodes, context)
}

// ---------------------------------------------------------------------------
// Markdown-aware embedded-HTML mode
// ---------------------------------------------------------------------------
//
// The functions below scan Markdown source and locate raw HTML regions without
// parsing or rewriting the Markdown around them. Fenced code, indented code
// and inline code spans are skipped first, so HTML-looking examples stay
// untouched. Complete HTML elements (including nested elements), comments,
// declarations and contiguous runs of HTML tags are converted as one fragment.

const HTML_BLOCK_TAGS = new Set([
  'address',
  'article',
  'aside',
  'base',
  'basefont',
  'blockquote',
  'body',
  'caption',
  'center',
  'col',
  'colgroup',
  'dd',
  'details',
  'dialog',
  'dir',
  'div',
  'dl',
  'dt',
  'fieldset',
  'figcaption',
  'figure',
  'footer',
  'form',
  'frame',
  'frameset',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'head',
  'header',
  'hr',
  'html',
  'iframe',
  'legend',
  'li',
  'link',
  'main',
  'math',
  'menu',
  'menuitem',
  'nav',
  'noframes',
  'noscript',
  'ol',
  'optgroup',
  'option',
  'p',
  'param',
  'pre',
  'script',
  'search',
  'section',
  'style',
  'summary',
  'svg',
  'table',
  'tbody',
  'td',
  'textarea',
  'tfoot',
  'th',
  'thead',
  'title',
  'tr',
  'track',
  'ul',
  'xmp',
])

function isHtmlRawTextTag(name) {
  return RAWTEXT_TAGS.has(name) || RCDATA_TAGS.has(name)
}

function scanToHtmlTagEnd(source, from) {
  let quote = ''
  for (let cursor = from; cursor < source.length; cursor += 1) {
    const char = source[cursor]
    if (quote) {
      if (char === quote) quote = ''
    } else if (char === '"' || char === "'") {
      quote = char
    } else if (char === '>') {
      return cursor + 1
    }
  }
  return -1
}

function scanHtmlCommentEnd(source, start) {
  // Abruptly closed empty comments, e.g. "<!-->" and "<!--->".
  if (source.startsWith('<!-->', start)) return start + 5
  if (source.startsWith('<!--->', start)) return start + 6

  const normalEnd = source.indexOf('-->', start + 4)
  const bangEnd = source.indexOf('--!>', start + 4)
  let end = -1
  if (normalEnd !== -1) end = normalEnd + 3
  if (bangEnd !== -1 && (end === -1 || bangEnd + 4 < end)) end = bangEnd + 4
  if (end === -1) {
    return source.length
  }
  return end
}

function scanHtmlCdataEnd(source, start) {
  const end = source.indexOf(']]>', start + 9)
  return end === -1 ? source.length : end + 3
}

/**
 * Recognize one raw-HTML construct at `start` in Markdown source. Returns null
 * for Markdown autolinks and other angle-bracket syntax that is not HTML.
 */
function scanHtmlConstruct(source, lowerSource, start) {
  if (source[start] !== '<') return null
  const next = source[start + 1]
  if (!next) return null

  if (source.startsWith('<!--', start)) {
    return { kind: 'comment', name: null, end: scanHtmlCommentEnd(source, start), selfClosing: false }
  }
  if (source.startsWith('<![CDATA[', start)) {
    return { kind: 'declaration', name: null, end: scanHtmlCdataEnd(source, start), selfClosing: false }
  }
  if (next === '!' || next === '?') {
    const end = scanToHtmlTagEnd(source, start + 2)
    return end === -1 ? null : { kind: 'declaration', name: null, end, selfClosing: false }
  }

  if (next === '/') {
    let cursor = start + 2
    if (!isAsciiAlphaCode(source.charCodeAt(cursor))) return null
    const nameStart = cursor
    while (
      cursor < source.length &&
      (isAsciiAlphanumericCode(source.charCodeAt(cursor)) || source[cursor] === '-')
    ) {
      cursor += 1
    }
    const name = lowerSource.slice(nameStart, cursor)
    const delimiter = source.charCodeAt(cursor)
    if (
      !Number.isNaN(delimiter) &&
      delimiter !== 62 &&
      delimiter !== 47 &&
      !isAsciiWhitespaceCode(delimiter)
    ) {
      return null
    }
    const end = scanToHtmlTagEnd(source, cursor)
    return end === -1 ? null : { kind: 'close', name, end, selfClosing: false }
  }

  if (!isAsciiAlphaCode(source.charCodeAt(start + 1))) return null

  let cursor = start + 1
  const nameStart = cursor
  while (
    cursor < source.length &&
    (isAsciiAlphanumericCode(source.charCodeAt(cursor)) || source[cursor] === '-')
  ) {
    cursor += 1
  }
  const name = lowerSource.slice(nameStart, cursor)
  const delimiter = source.charCodeAt(cursor)
  if (
    !Number.isNaN(delimiter) &&
    delimiter !== 62 &&
    delimiter !== 47 &&
    !isAsciiWhitespaceCode(delimiter)
  ) {
    // This also rules out Markdown autolinks such as <https://...> and
    // <name@example.com>, whose "tag name" is followed by ':' or '@'.
    return null
  }

  let selfClosing = false
  while (cursor < source.length) {
    while (cursor < source.length && isAsciiWhitespaceCode(source.charCodeAt(cursor))) {
      cursor += 1
    }
    if (cursor >= source.length) break
    if (source[cursor] === '>') {
      return { kind: 'open', name, end: cursor + 1, selfClosing }
    }
    if (source[cursor] === '/') {
      if (source[cursor + 1] === '>') {
        selfClosing = true
        return { kind: 'open', name, end: cursor + 2, selfClosing }
      }
      cursor += 1
      continue
    }

    const attributeStart = cursor
    while (
      cursor < source.length &&
      !isAsciiWhitespaceCode(source.charCodeAt(cursor)) &&
      source[cursor] !== '/' &&
      source[cursor] !== '>' &&
      source[cursor] !== '='
    ) {
      cursor += 1
    }
    if (cursor === attributeStart) {
      cursor += 1
      continue
    }
    while (cursor < source.length && isAsciiWhitespaceCode(source.charCodeAt(cursor))) {
      cursor += 1
    }
    if (source[cursor] === '=') {
      cursor += 1
      while (cursor < source.length && isAsciiWhitespaceCode(source.charCodeAt(cursor))) {
        cursor += 1
      }
      const quote = source[cursor]
      if (quote === '"' || quote === "'") {
        cursor += 1
        while (cursor < source.length && source[cursor] !== quote) cursor += 1
        if (source[cursor] === quote) cursor += 1
      } else {
        while (
          cursor < source.length &&
          !isAsciiWhitespaceCode(source.charCodeAt(cursor)) &&
          source[cursor] !== '>'
        ) {
          cursor += 1
        }
      }
    }
  }

  // An opening tag that never reaches '>' is not raw HTML in Markdown.
  return null
}

function findMatchingHtmlClose(source, lowerSource, start, opening) {
  const rootName = opening.name
  let depth = 1
  let cursor = opening.end

  while (cursor < source.length) {
    const nextLt = source.indexOf('<', cursor)
    if (nextLt === -1) return -1
    const construct = scanHtmlConstruct(source, lowerSource, nextLt)
    if (!construct) {
      cursor = nextLt + 1
      continue
    }

    if (construct.kind === 'open') {
      if (!construct.selfClosing && !VOID_TAGS.has(construct.name)) {
        if (isHtmlRawTextTag(construct.name)) {
          const rawClose = findRawTextEnd(source, lowerSource, construct.end, construct.name)
          if (rawClose === -1) return -1
          const rawCloseEnd = scanToHtmlTagEnd(source, rawClose)
          if (rawCloseEnd === -1) return -1
          cursor = rawCloseEnd
          continue
        }
        if (construct.name === rootName) depth += 1
      }
    } else if (construct.kind === 'close' && construct.name === rootName) {
      depth -= 1
      if (depth === 0) return construct.end
    }
    cursor = construct.end
  }
  return -1
}

function findHtmlBlockFallbackEnd(source, from) {
  const blankLinePattern = /\n[ \t\r]*\n/g
  blankLinePattern.lastIndex = from
  const match = blankLinePattern.exec(source)
  return match ? match.index : source.length
}

function isAtHtmlBlockStart(source, start) {
  const lineStart = source.lastIndexOf('\n', start - 1) + 1
  return /^[ \t]*$/.test(source.slice(lineStart, start))
}

function hasEscapedInlineOpener(source, start, name) {
  const blankLine = source.lastIndexOf('\n\n', start - 1)
  const paragraphStart = blankLine === -1 ? 0 : blankLine + 2
  const prefix = asciiLower(source.slice(paragraphStart, start))
  const needle = '\\<' + name
  let found = prefix.indexOf(needle)
  while (found !== -1) {
    // An odd number of backslashes escapes the "<". With an even number the
    // opener is a real raw-HTML start tag, not a literal example.
    let slashCount = 0
    for (let cursor = found; cursor >= 0 && prefix[cursor] === '\\'; cursor -= 1) {
      slashCount += 1
    }
    const afterName = prefix[found + needle.length]
    const delimiter = afterName === undefined || /[ \t\n\f\r/>]/.test(afterName)
    if (slashCount % 2 === 1 && delimiter) return true
    found = prefix.indexOf(needle, found + 1)
  }
  return false
}

function findHtmlConstructRegionEnd(source, lowerSource, start, construct) {
  if (construct.kind === 'comment' || construct.kind === 'declaration') return construct.end
  if (construct.kind === 'close') {
    // A block-level closing tag on its own line is a CommonMark HTML block
    // (type 6). Other closing tags are also malformed HTML when no opening tag
    // owns them, so consume them as empty markup instead of leaking a literal
    // "</strong>" into Markdown. Preserve a lone closing tag when its opener
    // was explicitly backslash-escaped in the same paragraph (e.g.
    // "Escaped \<b>literal</b>"): that closing tag is meant as visible text.
    if (HTML_BLOCK_TAGS.has(construct.name) && isAtHtmlBlockStart(source, start)) {
      return construct.end
    }
    if (VOID_TAGS.has(construct.name) || hasEscapedInlineOpener(source, start, construct.name)) {
      return -1
    }
    return construct.end
  }
  if (construct.kind !== 'open') return -1
  if (VOID_TAGS.has(construct.name) || construct.selfClosing) return construct.end

  if (isHtmlRawTextTag(construct.name)) {
    const rawClose = findRawTextEnd(source, lowerSource, construct.end, construct.name)
    if (rawClose === -1) {
      return HTML_BLOCK_TAGS.has(construct.name) && isAtHtmlBlockStart(source, start)
        ? source.length
        : -1
    }
    const closeEnd = scanToHtmlTagEnd(source, rawClose)
    return closeEnd === -1 ? source.length : closeEnd
  }

  // CommonMark type-6 HTML blocks (div, details, table, p, section, ...)
  // end at the first blank line, whether or not the source eventually closes
  // the tag. Markdown after that blank line is Markdown again; this is what
  // makes GitHub/Modrinth-style "<details>...<summary>...</summary>\n\n**md**"
  // work. Raw-text elements (pre/script/style/textarea) were handled above
  // and continue to their matching closing tag across blank lines.
  if (HTML_BLOCK_TAGS.has(construct.name) && isAtHtmlBlockStart(source, start)) {
    const blockEnd = findHtmlBlockFallbackEnd(source, construct.end)
    const matched = findMatchingHtmlClose(source, lowerSource, start, construct)
    // If the element really closes before the first blank line, stop exactly
    // at its closing tag so following Markdown on the next line stays
    // untouched. If the first blank line comes earlier, that blank line ends
    // the HTML block and the inner Markdown is handled separately.
    if (matched !== -1 && matched <= blockEnd) return matched
    return blockEnd
  }

  const matched = findMatchingHtmlClose(source, lowerSource, start, construct)
  if (matched !== -1) return matched
  // An unmatched inline tag is Markdown text rather than embedded HTML.
  return -1
}

function isHtmlBlockConstruct(construct) {
  return (
    (construct.kind === 'open' || construct.kind === 'close') &&
    HTML_BLOCK_TAGS.has(construct.name)
  )
}

/**
 * Return the end of one raw HTML run. Adjacent tags separated only by
 * non-blank whitespace are grouped so that block-level and inline elements are
 * converted together and do not lose their relative spacing.
 */
function findHtmlRun(source, lowerSource, start, first) {
  let end = findHtmlConstructRegionEnd(source, lowerSource, start, first)
  if (end === -1) return null
  let block = isHtmlBlockConstruct(first)
  const openedVoidElements = new Set()
  if (first.kind === 'open' && VOID_TAGS.has(first.name)) openedVoidElements.add(first.name)
  let cursor = end

  while (cursor < source.length) {
    let next = cursor
    while (
      next < source.length &&
      (source[next] === ' ' || source[next] === '\t' || source[next] === '\n' || source[next] === '\r')
    ) {
      next += 1
    }
    const whitespace = source.slice(cursor, next)
    const hasBlankLine = /\n[ \t\r]*\n/.test(whitespace)
    if (!whitespace && source[next] !== '<') break
    if (source[next] !== '<') break

    if (whitespace.indexOf('\n') !== -1) {
      const lineStart = source.lastIndexOf('\n', next - 1) + 1
      const indentation = source.slice(lineStart, next)
      let columns = 0
      for (const char of indentation) {
        if (char === '\t') columns += 4 - (columns % 4)
        else columns += 1
      }
      if (columns >= 4) break
    }

    const following = scanHtmlConstruct(source, lowerSource, next)
    if (!following) break
    // Across a blank line only a run that is already a block may continue
    // into another block-level construct. In particular, never attach a
    // closing wrapper tag (for example the </div> after Markdown inside a
    // blank-line-separated div) to the preceding inline HTML or prose.
    if (hasBlankLine && (!block || following.kind === 'close')) break
    let followingEnd = findHtmlConstructRegionEnd(source, lowerSource, next, following)
    if (
      followingEnd <= next &&
      following.kind === 'close' &&
      openedVoidElements.has(following.name)
    ) {
      // HTML parsers ignore closing tags for void elements. If the matching
      // opening element is in this run, consume the closing tag with it so
      // "<img ...></img>" does not leak a literal "</img>" into Markdown.
      // Standalone closing tags remain untouched, preserving literal text
      // such as an escaped opener followed by "</b>".
      followingEnd = following.end
    }
    if (followingEnd <= next) break
    if (following.kind === 'open' && VOID_TAGS.has(following.name)) {
      openedVoidElements.add(following.name)
    }
    block = block || isHtmlBlockConstruct(following)
    end = followingEnd
    cursor = followingEnd
  }

  return { end, block }
}

function getLineStart(source, index) {
  return source.lastIndexOf('\n', index - 1) + 1
}

function getIndentColumns(text) {
  let columns = 0
  for (const char of text) {
    if (char === '\t') columns += 4 - (columns % 4)
    else if (char === ' ') columns += 1
    else break
  }
  return columns
}

function previousLineIsBlankOrStart(source, lineStart) {
  if (lineStart === 0) return true
  const previousEnd = lineStart - 1
  const previousStart = source.lastIndexOf('\n', previousEnd - 1) + 1
  return /^[ \t\r]*$/.test(source.slice(previousStart, previousEnd))
}

function getListMarkerInfo(line) {
  const match = line.match(/^([ \t]*)([-+*]|\d+[.)])([ \t]+)\S/)
  if (!match) return null
  let contentIndent = getIndentColumns(match[1]) + match[2].length
  for (const char of match[3]) {
    if (char === '\t') contentIndent += 4 - (contentIndent % 4)
    else contentIndent += 1
  }
  return { contentIndent }
}

function getPreviousNonBlankLine(source, lineStart) {
  let searchEnd = lineStart - 1
  while (searchEnd > 0) {
    const previousStart = source.lastIndexOf('\n', searchEnd - 1) + 1
    const line = source.slice(previousStart, searchEnd).replace(/\r$/, '')
    if (/\S/.test(line)) {
      return line
    }
    searchEnd = previousStart - 1
  }
  return ''
}

// Find the nearest list context that an indented line (or a fenced block)
// belongs to. Indented non-list lines between the marker and the current
// line are allowed because they can be continuation paragraphs of that item.
function getActiveListMarker(source, lineStart, indentColumns) {
  let searchEnd = lineStart - 1
  while (searchEnd > 0) {
    const previousStart = source.lastIndexOf('\n', searchEnd - 1) + 1
    const line = source.slice(previousStart, searchEnd).replace(/\r$/, '')
    if (/\S/.test(line)) {
      const marker = getListMarkerInfo(line)
      if (marker) {
        return indentColumns >= marker.contentIndent ? marker : null
      }
      if (getIndentColumns(line) === 0) return null
    }
    searchEnd = previousStart - 1
  }
  return null
}

function findFencedCodeEndAllowedIndent(source, lineStart, indentColumns) {
  if (indentColumns <= 3) return true
  const marker = getActiveListMarker(source, lineStart, indentColumns)
  return (
    marker !== null &&
    indentColumns >= marker.contentIndent &&
    indentColumns - marker.contentIndent <= 3
  )
}

function findFencedCodeEnd(source, lineStart) {
  let cursor = lineStart
  while (cursor < source.length && (source[cursor] === ' ' || source[cursor] === '\t')) cursor += 1
  if (!findFencedCodeEndAllowedIndent(source, lineStart, getIndentColumns(source.slice(lineStart, cursor)))) {
    return -1
  }
  const marker = source[cursor]
  if (marker !== '`' && marker !== '~') return -1

  let markerLength = 0
  while (source[cursor + markerLength] === marker) markerLength += 1
  if (markerLength < 3) return -1

  let infoEnd = source.indexOf('\n', cursor + markerLength)
  if (infoEnd === -1) infoEnd = source.length
  const info = source.slice(cursor + markerLength, infoEnd)
  if (marker === '`' && info.includes('`')) return -1

  let scan = infoEnd < source.length ? infoEnd + 1 : source.length
  while (scan < source.length) {
    let lineEnd = source.indexOf('\n', scan)
    if (lineEnd === -1) lineEnd = source.length
    let runStart = scan
    while (runStart < lineEnd && (source[runStart] === ' ' || source[runStart] === '\t')) runStart += 1
    let runLength = 0
    while (runStart + runLength < lineEnd && source[runStart + runLength] === marker) runLength += 1
    if (runLength >= markerLength) {
      const rest = source.slice(runStart + runLength, lineEnd)
      if (/^[ \t]*\r?$/.test(rest)) {
        return lineEnd < source.length ? lineEnd + 1 : lineEnd
      }
    }
    scan = lineEnd < source.length ? lineEnd + 1 : lineEnd
  }
  return source.length
}

function findIndentedCodeEnd(source, lineStart) {
  let scan = lineStart
  let end = lineStart

  while (scan < source.length) {
    let lineEnd = source.indexOf('\n', scan)
    if (lineEnd === -1) lineEnd = source.length
    let contentEnd = lineEnd
    if (contentEnd > scan && source[contentEnd - 1] === '\r') contentEnd -= 1
    let contentStart = scan
    while (contentStart < contentEnd && (source[contentStart] === ' ' || source[contentStart] === '\t')) {
      contentStart += 1
    }
    const blank = contentStart === contentEnd
    if (!blank && getIndentColumns(source.slice(scan, contentStart)) < 4) break
    end = lineEnd < source.length ? lineEnd + 1 : lineEnd
    scan = end
  }
  return end
}

function findClosingBacktickRun(source, from, length) {
  const blankLine = /\n[ \t\r]*\n/.exec(source.slice(from))
  const limit = blankLine ? from + blankLine.index : source.length
  let cursor = from
  while (cursor < limit) {
    const tick = source.indexOf('`', cursor)
    if (tick === -1 || tick >= limit) return -1
    let count = 1
    while (source[tick + count] === '`') count += 1
    if (count === length) return tick + count
    cursor = tick + count
  }
  return -1
}

function getInlineListIndent(source, cursor, linePrefix) {
  const lineStart = getLineStart(source, cursor)
  if (/^[ \t]+$/.test(linePrefix) && linePrefix.length > 0) {
    const columns = getIndentColumns(linePrefix)
    return getActiveListMarker(source, lineStart, columns) ? linePrefix : null
  }
  const markerOnly = linePrefix.match(/^([ \t]*)([-+*]|\d+[.)])([ \t]+)$/)
  if (markerOnly) {
    let columns = getIndentColumns(markerOnly[1]) + markerOnly[2].length
    for (const char of markerOnly[3]) {
      if (char === '\t') columns += 4 - (columns % 4)
      else columns += 1
    }
    return ' '.repeat(columns)
  }
  return null
}

function convertHtmlFragment(html, block) {
  const source = html.replace(/\r\n?/g, '\n')
  const documentRoot = parseHtml(source)
  const bodyNodes = collectBodyNodes(documentRoot)
  const parts = bodyNodes
    .map((child) => {
      const converted = convertNode(child, { listDepth: 0, inPre: false })
      if (block && (child.nodeType === TEXT_NODE || !BLOCK_TAGS.has(child.tagName))) {
        return trimInlineSpaces(converted)
      }
      return converted
    })
    .filter(Boolean)

  if (block) return trimBlock(parts.join('\n\n'))

  // Inline runs such as "<strong>A</strong> <em>B</em>" must not gain blank
  // lines between their top-level nodes. Join their converted children
  // directly; this also preserves the newline produced by an inline <br>.
  return parts.join('')
}

// A Markdown backslash hard break is only valid between two non-blank lines of
// the same paragraph. A top-level HTML fragment can contain a <br> at either
// edge (or several consecutive ones), where blindly emitting "\\\n" leaves a
// visible stray backslash. Mark those generated breaks first, then validate
// each one against the fully assembled Markdown (including the untouched
// Markdown surrounding the HTML fragment).
function normalizeGeneratedHardBreaks(markdown, marker) {
  const lines = markdown.split('\n')
  const normalized = []
  const affectedGaps = []
  // A line containing only a blockquote marker has no visible content either;
  // treating ">" as text would leave a "</br>"-style line inside a quote.
  const hasVisibleText = (text) =>
    text
      .replace(/\r/g, '')
      .replace(/^(?:[ \t]*>[ \t]?)+/, '')
      .trim() !== ''
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index]
    if (!line.includes(marker)) {
      normalized.push(line)
      continue
    }
    const content = line.split(marker).join('')
    const currentHasText = hasVisibleText(content)
    if (!currentHasText) {
      // A <br> at the start of a line has no text to break after. Drop the
      // generated line entirely rather than turning it into an extra blank
      // line (its surrounding Markdown already carries the paragraph gap).
      affectedGaps.push(normalized.length)
      continue
    }
    const next = lines[index + 1]
    const nextHasText =
      next !== undefined && hasVisibleText(next.split(marker).join(''))
    // Keep a real hard break only when it is between two non-blank lines.
    // Otherwise remove just the marker; its line ending is still needed to
    // separate paragraphs (or is simply redundant at a block boundary).
    if (nextHasText) {
      normalized.push(line.split(marker).join('\\'))
    } else {
      // The space before a removed trailing <br> is not part of the visible
      // paragraph text either; do not leave trailing whitespace behind.
      normalized.push(content.replace(/[ \t]+(\r?)$/, '$1'))
      // Consecutive <br> tags represent a blank line, not a soft wrap. The
      // following marker-only line will be removed, so retain that paragraph
      // separation explicitly.
      if (next !== undefined && next.includes(marker)) normalized.push('')
      // The marker's line ending plus the source's own blank line(s) must not
      // accumulate into multiple empty paragraphs at the removed <br>.
      affectedGaps.push(normalized.length)
    }
  }
  if (affectedGaps.length === 0) return normalized.join('\n')

  const isBlank = (line) => line.replace(/\r/g, '').trim() === ''
  const collapsed = []
  for (let index = 0; index < normalized.length; index += 1) {
    if (!isBlank(normalized[index])) {
      collapsed.push(normalized[index])
      continue
    }
    let end = index
    while (end < normalized.length && isBlank(normalized[end])) end += 1
    const touchesRemovedBreak = affectedGaps.some(
      (position) => position >= index && position <= end,
    )
    if (touchesRemovedBreak) {
      collapsed.push('')
    } else {
      collapsed.push(...normalized.slice(index, end))
    }
    index = end - 1
  }
  return collapsed.join('\n')
}

function convertMarkdownWithEmbeddedHtml(html) {
  // Scan a newline-normalized copy, but keep an index map back to the original
  // so untouched Markdown/code is copied byte-for-byte (including CRLF/CR).
  const rawSource = html
  const source = rawSource.replace(/\r\n?/g, '\n')
  if (!source.trim()) return ''
  const lowerSource = asciiLower(source)
  const originalIndex = new Array(source.length + 1)
  let rawCursor = 0
  for (let index = 0; index < source.length; index += 1) {
    originalIndex[index] = rawCursor
    rawCursor += rawSource.startsWith('\r\n', rawCursor) ? 2 : 1
  }
  originalIndex[source.length] = rawSource.length
  const firstLineEnding = rawSource.match(/\r\n|\r|\n/)
  const lineEnding = firstLineEnding ? firstLineEnding[0] : '\n'
  // A private-use marker absent from the input, so untouched Markdown can
  // never be mistaken for a generated <br> hard break.
  let hardBreakMarker = '\ue000'
  while (rawSource.includes(hardBreakMarker)) hardBreakMarker += '\ue000'

  let output = ''
  let plainStart = 0
  let cursor = 0

  while (cursor < source.length) {
    if (cursor === 0 || source[cursor - 1] === '\n') {
      const fenceEnd = findFencedCodeEnd(source, cursor)
      if (fenceEnd !== -1) {
        cursor = fenceEnd
        continue
      }
      if (
        previousLineIsBlankOrStart(source, cursor) &&
        getIndentColumns(source.slice(cursor)) >= 4
      ) {
        const codeEnd = findIndentedCodeEnd(source, cursor)
        if (codeEnd > cursor) {
          const indentColumns = getIndentColumns(source.slice(cursor))
          const activeListMarker = getActiveListMarker(source, cursor, indentColumns)
          // Inside a list item, only indentation beyond the content column
          // that also has four extra columns is an indented code block. Less
          // indentation is list-item content (and may contain real HTML).
          const isListContinuation =
            activeListMarker !== null &&
            indentColumns < activeListMarker.contentIndent + 4
          if (!isListContinuation) {
            cursor = codeEnd
            continue
          }
        }
      }
    }

    const char = source[cursor]
    if (char === '\\') {
      cursor = Math.min(cursor + 2, source.length)
      continue
    }

    if (char === '`') {
      let tickCount = 1
      while (source[cursor + tickCount] === '`') tickCount += 1
      const codeEnd = findClosingBacktickRun(source, cursor + tickCount, tickCount)
      if (codeEnd !== -1) {
        cursor = codeEnd
        continue
      }
      cursor += tickCount
      continue
    }

    if (char === '&') {
      const entityEnd = matchHtmlEntityReference(source, cursor)
      if (entityEnd !== -1) {
        output += rawSource.slice(originalIndex[plainStart], originalIndex[cursor])
        cursor = entityEnd
        plainStart = cursor
        continue
      }
    }

    if (char === '<') {
      const first = scanHtmlConstruct(source, lowerSource, cursor)
      if (first) {
        const run = findHtmlRun(source, lowerSource, cursor, first)
        if (run) {
          const fragment = source.slice(cursor, run.end)
          let converted = convertHtmlFragment(fragment, run.block)
          // Validate every generated hard break after all wrappers (paragraphs,
          // list items, headings, etc.) have been rendered. This also catches
          // adjacent <br><br> sequences inside a container, which previously
          // produced a line containing nothing but a backslash.
          converted = converted.replaceAll('\\\n', hardBreakMarker + '\n')

          output += rawSource.slice(originalIndex[plainStart], originalIndex[cursor])
          if (run.block && converted === '') {
            // Removing a wrapper/comment/script HTML block should not leave a
            // run of four or more line breaks between the surrounding
            // Markdown paragraphs. Trailing whitespace here is outside code
            // (code regions were already skipped), so trimming it is safe.
            output = output.replace(/[ \t\r\n]+$/, '')
            cursor = run.end
            if (output === '') {
              while (cursor < source.length && /[ \t\r\n]/.test(source[cursor])) cursor += 1
            }
            plainStart = cursor
            continue
          }
          const linePrefix = source.slice(getLineStart(source, cursor), cursor)
          // HTML on a list marker line ("- <div>...") or in genuine list-item
          // content keeps that list positioning. Plain top-level indentation
          // (for example "Before\n  <div>...") is not mistaken for a list.
          const listIndent = getInlineListIndent(source, cursor, linePrefix)
          const blockIsIndented = listIndent !== null
          if (blockIsIndented && converted.indexOf('\n') !== -1) {
            // The first line is already preceded by the original indentation
            // (part of linePrefix); indent continuation lines to keep a
            // multi-block conversion inside the same Markdown list item.
            converted = converted
              .split('\n')
              .map((line, index) => (index === 0 || line === '' ? line : listIndent + line))
              .join('\n')
          }
          const needsBlockBoundary = run.block && converted && !blockIsIndented
          if (needsBlockBoundary) {
            // A converted block must not touch adjacent prose. The source's
            // own whitespace is retained; only the missing separating newline
            // (or blank line) is added when Markdown used none/a single one.
            output = output.replace(/[ \t]+$/, '')
            const normalizedOutput = output.replace(/\r\n?/g, '\n')
            if (normalizedOutput && !/\n[ \t]*\n$/.test(normalizedOutput)) {
              output += /[\r\n]$/.test(output) ? lineEnding : lineEnding + lineEnding
            }
          }
          output += converted
          if (needsBlockBoundary) {
            const suffix = source.slice(run.end)
            if (suffix) {
              if (/^[ \t\r]*\n[ \t\r]*\n/.test(suffix)) {
                // Already separated by a blank line.
              } else if (/^[ \t\r]*\n/.test(suffix)) {
                output += lineEnding
              } else {
                output += lineEnding + lineEnding
              }
            }
          }
          cursor = run.end
          plainStart = cursor
          continue
        }
      }
    }

    cursor += 1
  }

  const result = output + rawSource.slice(originalIndex[plainStart])
  return normalizeGeneratedHardBreaks(result, hardBreakMarker)
}

/**
 * Convert an HTML string or HTML document fragment to Markdown.
 *
 * The input may also be Markdown/GFM containing raw HTML: only the embedded
 * HTML regions are converted; Markdown outside those regions is copied
 * unchanged. Fenced code, indented code and inline code spans are protected.
 *
 * Unlike the original browser implementation, this function does not need
 * `window`, a DOM implementation, `DOMParser` or `Node` globals. It is
 * synchronous and deterministic.
 *
 * @param {string} html HTML source, or Markdown source with embedded HTML.
 * @returns {string} Markdown output.
 */
export function convertHtmlToMarkdown(html) {
  return convertMarkdownWithEmbeddedHtml(html)
}

export default convertHtmlToMarkdown
