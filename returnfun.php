<?php

function sum($eng,$math,$sc){
    $a = $eng + $math + $sc ;

      return $a;
}
function avrage($per){
    $q = $per / 3 ;
    echo $q."%";
}
$total=sum(45,78,69);
avrage($total);
?>