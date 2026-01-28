function ShowGDadvertisement(){
	if (typeof gdsdk !== 'undefined' && gdsdk.showAd !== 'undefined') {
         gdsdk.showAd();
    }
};

function ShowGDrewardAdvertisement(){
	if (gdsdk !== 'undefined' && gdsdk.showAd !== 'undefined') {
    	gdsdk.showAd('rewarded');
  	}	
};

function hasRewardAd(){
	if (gdsdk !== 'undefined' && gdsdk.preloadAd !== 'undefined') {
		//console.log("defined");
      	gdsdk
        .preloadAd('rewarded')
        .then(response => {
          gml_Script_gmcallback_GD_has_reward();
          //return 1;
        });
        /*.error(error => {
          //gml_Script_gmcallback_GD_no_reward();
          //return 0;
        });*/
    }
    /*else{
    	console.log("not defined");
    }*/
    //return _available;
};

function debugON(){
	if (gdsdk !== 'undefined' && gdsdk.preloadAd !== 'undefined') {
		gdsdk.openConsole();
	}
};
