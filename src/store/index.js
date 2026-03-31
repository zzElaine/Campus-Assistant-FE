import { createStore } from 'vuex'

export default createStore({
  state: {
    location: {
      "name": "芜湖",
      "id": "101220301",
      "lat": "31.33250",
      "lon": "118.37820",
      "adm2": "芜湖",
      "adm1": "安徽省",
    }
  
  },
  mutations: {
    updateLocationMutation(state,location){
      state.location = location
    }
  },
  actions: {
    updateLocationAction(context,location){
      context.commit('updateLocationMutation',location)
    }
  },
  getters: {
  },
  modules: {
  }
})