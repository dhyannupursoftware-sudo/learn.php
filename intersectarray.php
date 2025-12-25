<?php
function cmp($cars,$colors){
    if($cars === $colors){
        return 0;
    }
    return($cars > $colors) ? 1 : -1 ;
}
$cars= ["a"=>"bmw","b"=>"honda","d"=>"kia","f"=>"huandia"];
$colors= ["a"=>"black","y"=>"green","J"=>"orange","n"=>"blue"];

$all=array_intersect_ukey($cars,$colors,"cmp");

echo"<pre>";
print_r ($all);
echo"</pre>";




?> 