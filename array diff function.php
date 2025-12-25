<?php

function compt($j,$r){
    if($j === $r){
        return 0;
    }
    return ($j > $r) ? 1 : -1 ;
}


$age= array(
 "A"=>'Dhyan',
"B"=>'krushna',
"C"=>'prashuk'); 

$a= array(
 "A"=>'dhyan',
"B"=>'krushna',
"F"=>'dhruv'); 
 
$w = array_diff_uassoc ($age,$a,"compt");





echo"<pre>";
print_r($w);
echo"</pre>";

?>