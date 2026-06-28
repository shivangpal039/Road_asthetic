const rewardUser = async(user,points)=>{

    user.points += points;

    if(user.points>=500 && !user.badges.includes("Gold")){
        user.badges.push("Gold");
    }

    else if(user.points>=250 && !user.badges.includes("Silver")){
        user.badges.push("Silver");
    }

    else if(user.points>=100 && !user.badges.includes("Bronze")){
        user.badges.push("Bronze");
    }

    await user.save();

}

module.exports = rewardUser;