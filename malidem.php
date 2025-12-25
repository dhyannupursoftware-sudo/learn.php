<?php
$emp=[
[1,"dhyan","makeer",50000],
[2,"mohan","agent",40000],
[3,"prashuk","saller",30000],
[4,"mayank","telly",20000],
];
echo "<table border='2px'
cellpadding='5px'cellspacing='0'>";
echo "<tr>"
<th> id <th>
<th> name <th>
<th> qulifiton <th>
<th> selary <th>
"</tr>";
foreach($emp as $a1){
    echo"<tr>";
    foreach($a1 as $s1){;
        echo "<td> $s1 </td>";
    }
    echo "</tr>";
}
echo "</table>";

?>