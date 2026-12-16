let oscilador=0;
function ConteoRegresivo()
{
    let fecha=new Date('2024','2','28','09','00','00')
    let hoy=new Date();
    
    if (fecha>hoy){
        cuentaatras();
    }else{
        document.getElementById('contador').innerHTML = '¡¡EL EVENTO YA HA TENIDO LUGAR!!';
    }
}
function cuentaatras(){
    oscilador=setInterval(tiempodescuento,1000);
}
function tiempodescuento(){
    let fecha=new Date('2024','2','28','09','00','00')
    let hoy=new Date();
    let dias=0
    let horas=0
    let minutos=0
    let segundos=0
   
    let diferencia=(fecha.getTime()-hoy.getTime())/1000
    dias=Math.floor(diferencia/86400)
    diferencia=diferencia-(86400*dias)
    horas=Math.floor(diferencia/3600)
    diferencia=diferencia-(3600*horas)
    minutos=Math.floor(diferencia/60)
    diferencia=diferencia-(60*minutos)
    segundos=Math.floor(diferencia)
    document.getElementById('contador').innerHTML = '' + dias + ' : ' + horas + ' : ' + minutos + ' : ' + segundos + '<br>' + 'Dias  -  Horas  -  Minutos - Segundos';
    if (dias==0 && horas==0 && minutos==0 && segundos==0){
        
        document.getElementById('contador').innerHTML = '0 Días para comienzo del Periodo de FCT de 2024!';
        window.clearInterval(oscilador); 
    }
        
} 

   
