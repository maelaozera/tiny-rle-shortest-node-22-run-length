f=require('fs')
i=f.readdirSync('/input')+''
s=f.readFileSync('/input/'+i)+''
f.mkdirSync('/output',{recursive:!0})
f.writeFileSync('/output/'+i.slice(0,-2)+'out',s.replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
